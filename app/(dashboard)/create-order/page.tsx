"use client";

import { useEffect, useState } from "react";
import OrderSection from "@/components/OrderSection";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import AddPickupAddressModal from "@/components/AddPickupAddressModal";
import ProductSection from "@/components/ProductSection";
import BuyerDetailsSection from "@/components/BuyerDetailsSection";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

/* helper */
const getVolumetricWeight = (l: number, b: number, h: number) =>
    +(l * b * h / 5000).toFixed(2);

export default function CreateOrderPage() {
    /* ---------------- PICKUP ---------------- */
    const [addresses, setAddresses] = useState<any[]>([]);
    const [query, setQuery] = useState("");
    const [pickup, setPickup] = useState<any>(null);
    const [showModal, setShowModal] = useState(false);

    /* ---------------- SUBMIT STATE ---------------- */
    const [isSubmitting, setIsSubmitting] = useState(false);

    /* ---------------- BUYER (SINGLE SOURCE OF TRUTH) ---------------- */
    const [buyerForm, setBuyerForm] = useState({
        buyerName: "",
        buyerPhone: "",
        buyerAltPhone: "",
        buyerEmail: "",
        buyerAddress: "",
        buyerPincode: "",
        buyerCity: "",
        buyerState: "",
    });

    const [buyerErrors, setBuyerErrors] = useState<Record<string, string>>({});


    /* ---------------- PRODUCTS ---------------- */
    const [products, setProducts] = useState<any[]>([]);


    const totalOrderValue = products.reduce(
        (sum, p) => sum + p.totalPrice,
        0
    );
    /*---------------Dangerous <Goods----------*/
    const [dangerousGoods, setDangerousGoods] = useState(false);
    /*-----------------Payment Method-------------*/
    const [paymentMethod, setPaymentMethod] = useState<"COD" | "PREPAID">("COD");

    /*-----------------Cancel -------------------*/
    const router = useRouter();
    //handler 
    const handleCancelOrder = () => {
        router.push("/orders");
    };
    /* ---------------- PACKAGE ---------------- */
    const [packageDetails, setPackageDetails] = useState({
        weight: "",
        length: "",
        breadth: "",
        height: "",
    });


    const handlePackageChange = (
        field: "weight" | "length" | "breadth" | "height",
        value: string
    ) => {
        const cleaned = value.replace(/[^0-9.]/g, "");
        if ((cleaned.match(/\./g) || []).length > 1) return;

        setPackageDetails((prev) => ({
            ...prev,
            [field]: cleaned,
        }));
    };

    const volumetricWeight =
        packageDetails.length &&
            packageDetails.breadth &&
            packageDetails.height
            ? getVolumetricWeight(
                Number(packageDetails.length),
                Number(packageDetails.breadth),
                Number(packageDetails.height)
            )
            : 0;

    const applicableWeight = Math.max(
        Number(packageDetails.weight) || 0,
        volumetricWeight
    );

    /* ---------------- FETCH PICKUPS ---------------- */
    useEffect(() => {
        const loadPickups = async () => {
            try {
                const res = await fetch("/api/pickup-address", {
                    credentials: "include",
                });

                if (!res.ok) return;

                const data = await res.json();
                setAddresses(data.data || []);
            } catch (err) {
                console.error("Pickup fetch failed", err);
            }
        };

        loadPickups();
    }, []);

    /* ---------------- CREATE ORDER ---------------- */
    const createOrder = async () => {
        if (isSubmitting) return;

        if (!pickup) {
            toast.error("Please select a pickup address");
            return;
        }

        if (Object.values(buyerErrors).some(Boolean)) {
            toast.error("Please fix buyer details");
            return;
        }

        if (!packageDetails.weight || Number(packageDetails.weight) <= 0) {
            toast.error("Package weight must be greater than 0");
            return;
        }

        setIsSubmitting(true);

        try {
            const payload = {
                pickupAddressId: pickup.id,

                buyer: {
                    name: buyerForm.buyerName,
                    phone: buyerForm.buyerPhone,
                    altPhone: buyerForm.buyerAltPhone,
                    email: buyerForm.buyerEmail,
                },

                buyerAddress: {
                    address: buyerForm.buyerAddress,
                    pincode: buyerForm.buyerPincode,
                    city: buyerForm.buyerCity,
                    state: buyerForm.buyerState,
                    country: "India",
                },

                products,

                packageDetails: {
                    weight: Number(packageDetails.weight),
                    length: Number(packageDetails.length),
                    breadth: Number(packageDetails.breadth),
                    height: Number(packageDetails.height),
                },

                paymentMethod,
            };


            if (
                !buyerForm.buyerName ||
                !buyerForm.buyerPhone ||
                !buyerForm.buyerAddress ||
                !buyerForm.buyerCity ||
                !buyerForm.buyerState ||
                !buyerForm.buyerPincode ||
                products.length === 0 ||
                !packageDetails.weight ||
                !packageDetails.length ||
                !packageDetails.breadth ||
                !packageDetails.height
            ) {
                toast.error("Please fill all required fields");
                return;
            }

            console.log("CREATE ORDER PAYLOAD", payload);

            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok) {
                toast.error(data.message || "Failed to create order");
                return;
            }

            toast.success(`Order created successfully!\nOrder No: ${data.data.orderNo}`);
            router.push("/orders");
        } catch (err) {
            console.error("CREATE ORDER ERROR ❌", err);
            toast.success("Something went wrong");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-20">
            <OrderSection title="Pick Up From">
                <Input
                    placeholder="Search pickup address"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

                {query && !pickup && (
                    <div className="mt-2 rounded-md border max-h-60 overflow-y-auto">
                        {addresses
                            .filter(
                                (a) =>
                                    a.tag
                                        .toLowerCase()
                                        .includes(query.toLowerCase()) ||
                                    a.city
                                        .toLowerCase()
                                        .includes(query.toLowerCase())
                            )
                            .map((a) => (
                                <div
                                    key={a.id}
                                    className="p-3 cursor-pointer hover:bg-white/10"
                                    onClick={() => {
                                        setPickup(a);
                                        setQuery(a.tag);
                                    }}
                                >
                                    <p className="font-semibold">
                                        {a.tag.toUpperCase()}
                                    </p>
                                    <p className="text-sm opacity-70">
                                        {a.address}, {a.city}
                                    </p>
                                </div>
                            ))}
                    </div>
                )}

                <Button
                    variant="outline"
                    className="mt-3"
                    onClick={() => setShowModal(true)}
                >
                    + Add new pickup address
                </Button>

                <AddPickupAddressModal
                    open={showModal}
                    onClose={() => setShowModal(false)}
                    pickupAddresses={addresses}
                />
            </OrderSection>

            <OrderSection title="Add Buyer’s Details">
                <BuyerDetailsSection
                    form={buyerForm}
                    setForm={setBuyerForm}
                    errors={buyerErrors}
                    setErrors={setBuyerErrors}
                />
            </OrderSection>

            <OrderSection title="Product Details">
                <ProductSection products={products} setProducts={setProducts} />
            </OrderSection>

            <OrderSection title="Package Details">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <input
                        className="input"
                        placeholder="Weight (kg) *"
                        value={packageDetails.weight}
                        onChange={(e) =>
                            handlePackageChange("weight", e.target.value)
                        }
                    />
                    <input
                        className="input"
                        placeholder="Length (cm)"
                        value={packageDetails.length}
                        onChange={(e) =>
                            handlePackageChange("length", e.target.value)
                        }
                    />
                    <input
                        className="input"
                        placeholder="Breadth (cm)"
                        value={packageDetails.breadth}
                        onChange={(e) =>
                            handlePackageChange("breadth", e.target.value)
                        }
                    />
                    <input
                        className="input"
                        placeholder="Height (cm)"
                        value={packageDetails.height}
                        onChange={(e) =>
                            handlePackageChange("height", e.target.value)
                        }
                    />
                </div>

                <div className="mt-3 flex gap-4">
                    <div>Volumetric Weight: {volumetricWeight} KG</div>
                    <div>Applicable Weight: {applicableWeight} KG</div>
                </div>

            </OrderSection>
            {/* Dangerous Goods */}
            <div className="mt-8">
                <h4 className="font-extrabold text-white">Dangerous Goods</h4>
                <p className="mt-1 mb-3 text-sm font-semibold text-slate-300">
                    Indicate whether the order contains any dangerous goods
                </p>

                <div className="flex gap-6 py-2">
                    <label
                        htmlFor="dangerousGoodsNo"
                        className="flex items-center gap-3 text-sm font-medium text-white cursor-pointer"
                    >
                        <input
                            id="dangerousGoodsNo"
                            type="radio"
                            name="dangerousGoods"
                            checked={!dangerousGoods}
                            onChange={() => setDangerousGoods(false)}
                            className="w-5 h-5"
                        />
                        No
                    </label>

                    <label
                        htmlFor="dangerousGoodsYes"
                        className="flex items-center gap-3 text-sm font-medium text-white cursor-pointer"
                    >
                        <input
                            id="dangerousGoodsYes"
                            type="radio"
                            name="dangerousGoods"
                            checked={dangerousGoods}
                            onChange={() => setDangerousGoods(true)}
                            className="w-5 h-5"
                        />
                        Yes
                    </label>
                </div>
            </div>

            {/*Payment Method */}
            <div className="mt-8">
                <h4 className="font-extrabold text-white"> Payment Method</h4>
                <p className="mt-1 mb-3 text-sm font-semibold text-slate-300">
                    Select how the buyer will pay
                </p>
                <div className="flex gap-6 py-2">
                    <label htmlFor="paymmentCOD"
                        className="flex items-center gap-3 text-sm font-medium text-white cursor-pointer">
                        <input
                            id="paymentCOD"
                            type="radio"
                            name="paymentMethod"
                            checked={paymentMethod === "COD"}
                            onChange={() => setPaymentMethod("COD")}
                            className="w-5 h-5"
                        />
                        Cash on Delivery (COD)
                    </label>

                    <label
                        htmlFor="paymentPREPAID"
                        className="flex items-center gap-3 text-sm font-medium text-white cursor-pointer"
                    >
                        <input
                            id="paymentPREPAID"
                            type="radio"
                            name="paymentMethod"
                            checked={paymentMethod === "PREPAID"}
                            onChange={() => setPaymentMethod("PREPAID")}
                            className="w-5 h-5"
                        />
                        Prepaid
                    </label>
                </div>





            </div>

            {/* Total Order Value */}
            <div className="mt-6 bg-white/95 text-black rounded-md p-4 flex justify-between items-center">
                <span className="font-semibold">Total Order Value</span>
                <span className="font-semibold">₹ {totalOrderValue}</span>
            </div>


            <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={handleCancelOrder} >Cancel</Button>
                <Button disabled={isSubmitting} onClick={createOrder}>
                    {isSubmitting ? "Creating Order..." : "Create Order"}
                </Button>

            </div>
        </div>
    );
}
