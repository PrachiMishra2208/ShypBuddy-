import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { successResponse, errorResponse } from "@/lib/api-response";
import { pickupAddressSchema } from "@/lib/validators/pickup.schema";
import { Prisma } from "@prisma/client";

// =======================
// POST: Create pickup address
// =======================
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

        // ✅ ZOD VALIDATION
        const parsed = pickupAddressSchema.safeParse(body);
        if (!parsed.success) {
            return errorResponse({
                statusCode: 400,
                message: parsed.error.issues[0].message,
            });
        }

        const data = parsed.data;

        // 🏠 CREATE ADDRESS
        const address = await prisma.address.create({
            data: {
                userId: user.id,
                tag: data.tag,
                phone: data.phone,
                address: data.address,
                city: data.city,
                state: data.state,
                pincode: data.pincode,
                country: data.country ?? "India",
            },
        });

        return successResponse({
            statusCode: 201,
            message: "Pickup address created",
            data: address,
        });
    } catch (error) {
        // 🚫 UNIQUE TAG ERROR
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
        ) {
            return errorResponse({
                statusCode: 400,
                message: "Pickup address tag already exists",
            });
        }

        console.error("Pickup address error:", error);
        return errorResponse({
            statusCode: 500,
            message: "Failed to create pickup address",
        });
    }
}

// =======================
// GET: Fetch pickup addresses
// =======================
export async function GET() {
    try {
        const user = await getCurrentUser();

        if (!user) {
            return errorResponse({
                statusCode: 401,
                message: "Unauthorized",
            });
        }

        const addresses = await prisma.address.findMany({
            where: { userId: user.id },
            orderBy: { createdAt: "desc" },
        });

        return successResponse({
            statusCode: 200,
            message: "Pickup addresses fetched",
            data: addresses,
        });
    } catch (error) {
        console.error("Fetch pickup addresses error:", error);
        return errorResponse({
            statusCode: 500,
            message: "Failed to fetch pickup addresses",
        });
    }
}
