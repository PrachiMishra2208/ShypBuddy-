import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { successResponse, errorResponse } from "@/lib/api-response";
import { NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        // 🔐 AUTH
        const user = await getCurrentUser();
        if (!user) {
            return errorResponse({
                statusCode: 401,
                message: "Unauthorized",
            });
        }

        // 📦 BODY
        const body = await req.json();
        const {
            buyer,
            buyerAddress,
            pickupAddressId,
            products,
            packageDetails,
            paymentMethod,
        } = body;
        //this is validation for all the fields :
        if (
            !buyer?.name ||
            !buyer?.phone ||
            !buyerAddress?.address ||
            !buyerAddress?.pincode ||
            !buyerAddress?.city ||
            !buyerAddress?.state ||
            !buyerAddress?.country ||
            !pickupAddressId ||
            !products?.length ||
            !packageDetails?.weight ||
            !packageDetails?.length ||
            !packageDetails?.breadth ||
            !packageDetails?.height ||
            !paymentMethod
        ) {
            return errorResponse({
                statusCode: 400,
                message:
                    "Please fill all required fields: Full Name, Mobile Number, Pickup Address, City, State, Country, Weight, Length, Breadth, Height, Products, Payment Method",
            });
        }

        // 🧮 WEIGHTS
        const volumetricWeight =
            (packageDetails.length *
                packageDetails.breadth *
                packageDetails.height) /
            5000;

        const applicableWeight = Math.max(
            packageDetails.weight,
            volumetricWeight
        );

        // 💰 TOTAL
        const totalOrderValue = products.reduce(
            (sum: number, p: any) => sum + p.unitPrice * p.quantity,
            0
        );

        // 🔁 TRANSACTION
        const order = await prisma.$transaction(async (tx) => {
            // 👤 BUYER
            const buyerRecord =
                (await tx.buyer.findFirst({
                    where: { userId: user.id, phone: buyer.phone },
                })) ??
                (await tx.buyer.create({
                    data: {
                        userId: user.id,
                        name: buyer.name,
                        phone: buyer.phone,
                        alternateNumber: buyer.altPhone || null,
                        email: buyer.email || null,
                    },
                }));

            // 🏠 SHIPPING ADDRESS
            // 🏠 SHIPPING ADDRESS (find or create)
            const shippingAddress =
                (await tx.address.findFirst({
                    where: {
                        userId: user.id,
                        tag: "Shipping",
                    },
                })) ??
                (await tx.address.create({
                    data: {
                        userId: user.id,
                        tag: "Shipping",
                        phone: buyer.phone,
                        address: buyerAddress.address,
                        pincode: buyerAddress.pincode,
                        city: buyerAddress.city,
                        state: buyerAddress.state,
                        country: buyerAddress.country || "India",
                    },
                }));


            // 📄 ORDER  ✅ FIX IS HERE
            const order = await tx.order.create({
                data: {
                    userId: user.id,
                    orderNo: Date.now().toString(), // ✅ FIXED
                    buyerId: buyerRecord.id,
                    pickupAddressId,
                    shippingAddressId: shippingAddress.id,

                    physicalWeight: packageDetails.weight,
                    length: packageDetails.length,
                    breadth: packageDetails.breadth,
                    height: packageDetails.height,
                    volumetricWeight: applicableWeight,

                    paymentMethod,
                    orderStatus: "CREATED",
                    totalOrderValue,
                },
            });

            // 📦 PRODUCTS
            for (const p of products) {
                const product = await tx.product.upsert({
                    where: {
                        userId_name: {
                            userId: user.id,
                            name: p.name,
                        },
                    },
                    update: {},
                    create: {
                        userId: user.id,
                        name: p.name,
                        category: p.category,
                        SKU: p.sku || null,
                        HSN: p.hsn || null,
                    },
                });

                await tx.orderProduct.create({
                    data: {
                        orderId: order.id,
                        productId: product.id,
                        quantity: p.quantity,
                        unitPrice: p.unitPrice,
                        totalPrice: p.quantity * p.unitPrice,
                    },
                });
            }

            return order;
        });

        return successResponse({
            statusCode: 201,
            message: "Order created successfully",
            data: {
                orderId: order.id,
                orderNo: order.orderNo,
            },
        });
    } catch (error) {
        console.error("CREATE ORDER ERROR:", error);
        return errorResponse({
            statusCode: 500,
            message: "Failed to create order",
        });
    }
}
export async function GET(req: NextRequest) {
    try {
        const user = await getCurrentUser();
        if (!user) {
            return errorResponse({
                statusCode: 401,
                message: "Unauthorized",
            });
        }

        const { searchParams } = new URL(req.url);

        // existing
        const orderNo = searchParams.get("orderNo");
        const sort = searchParams.get("sort");

        // ✅ NEW: filters
        const paymentMode = searchParams.get("paymentMode");
        const tag = searchParams.get("tag");
        const sku = searchParams.get("sku");
        const hsn = searchParams.get("hsn");
        const fromDate = searchParams.get("fromDate");
        const toDate = searchParams.get("toDate");

        // pagination
        const page = Number(searchParams.get("page") || 1);
        const limit = Number(searchParams.get("limit") || 10);
        const skip = (page - 1) * limit;

        const where: any = {
            userId: user.id,
        };

        // existing
        if (orderNo) {
            where.orderNo = {
                contains: orderNo,
            };
        }

        // ✅ Payment Mode
        if (paymentMode) {
            where.paymentMethod = paymentMode;
        }

        // ✅ Pickup Tag
        if (tag) {
            where.pickupAddress = {
                tag,
            };
        }

        // ✅ SKU
        if (sku) {
            where.products = {
                some: {
                    product: {
                        SKU: {
                            contains: sku,
                            mode: "insensitive",
                        },
                    },
                },
            };
        }

        // ✅ HSN
        if (hsn) {
            where.products = {
                some: {
                    product: {
                        HSN: {
                            contains: hsn,
                            mode: "insensitive",
                        },
                    },
                },
            };
        }

        // ✅ Date range
        if (fromDate && toDate) {
            where.createdAt = {
                gte: new Date(fromDate),
                lte: new Date(toDate),
            };
        }

        // count
        const totalCount = await prisma.order.count({ where });

        // fetch orders
        const orders = await prisma.order.findMany({
            where,
            skip,
            take: limit,
            orderBy: {
                createdAt: sort === "oldest" ? "asc" : "desc",
            },

            include: {
                buyer: true,
                pickupAddress: true,
                products: {
                    include: {
                        product: true,
                    },
                },
            },
        });

        return successResponse({
            statusCode: 200,
            message: "Orders fetched",
            data: {
                orders,
                pagination: {
                    total: totalCount,
                    page,
                    limit,
                    totalPages: Math.ceil(totalCount / limit),
                },
            },
        });
    } catch (error) {
        console.error("Fetch orders error:", error);
        return errorResponse({
            statusCode: 500,
            message: "Failed to fetch orders",
        });
    }
}
