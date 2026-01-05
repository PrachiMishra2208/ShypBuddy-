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
import SectionCard from "@/components/SectionCard";

/* helper */
const getVolumetricWeight = (l: number, b: number, h: number) =>
    +(l * b * h / 5000).toFixed(2);

export default function CreateOrderPage() {
    /* ---------------- PICKUP ---------------- */
    const [isRtoSameAsPickup, setIsRtoSameAsPickup] = useState(true);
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
        <div className="min-h-screen bg-[#0B1220] px-4 py-8 text-white">
            <div className="max-w-6xl mx-auto">

                {/* PICKUP ADDRESS */}
                <SectionCard
                    title="Pick Up From"
                    className="bg-[#111A2E] border border-white/5 rounded-xl p-6 mb-6"
                >
                    <Input
                        placeholder="Search pickup address"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="bg-[#0F172A] border border-white/10 text-white placeholder:text-slate-400"
                    />

                    {/* PICKUP ADDRESS LIST */}
                    <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
                        {addresses
                            .filter((addr) =>
                                addr.tag.toLowerCase().includes(query.toLowerCase())
                            )
                            .map((addr) => (
                                <div
                                    key={addr.id}
                                    onClick={() => setPickup(addr)}
                                    className={`cursor-pointer rounded-md border p-3 transition
                  ${pickup?.id === addr.id
                                            ? "border-blue-500 bg-blue-500/10"
                                            : "border-white/10 hover:bg-white/5"
                                        }`}
                                >
                                    <div className="font-medium text-white">
                                        {addr.tag}
                                    </div>
                                    <div className="text-sm text-slate-400">
                                        {addr.address}, {addr.city}
                                    </div>
                                </div>
                            ))}

                        {addresses.length === 0 && (
                            <p className="text-sm text-slate-400">
                                No pickup addresses found
                            </p>
                        )}
                    </div>

                    {/* ADD NEW PICKUP ADDRESS */}
                    <button
                        type="button"
                        onClick={() => setShowModal(true)}
                        className="mt-4 flex items-center gap-1 text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="h-6 w-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                            />
                        </svg>
                        <span>Add new pickup address</span>
                    </button>
                </SectionCard>

                {/* RTO */}
                <div className="mb-6 flex items-center gap-3">
                    <input
                        type="checkbox"
                        checked={isRtoSameAsPickup}
                        onChange={(e) => setIsRtoSameAsPickup(e.target.checked)}
                        className="h-4 w-4 accent-blue-500"
                    />
                    <label className="text-sm text-slate-200">
                        RTO (Return To Origin) Address is same as Pickup Address
                    </label>
                </div>

                {/* BUYER DETAILS */}
                <SectionCard
                    title="Add Buyer's Details"
                    className="bg-[#111A2E] border border-white/5 rounded-xl p-6 mb-6"
                >
                    <BuyerDetailsSection
                        form={buyerForm}
                        setForm={setBuyerForm}
                        errors={buyerErrors}
                        setErrors={setBuyerErrors}
                    />
                </SectionCard>

                {/* PRODUCT DETAILS */}
                <SectionCard
                    title="Product Details"
                    className="bg-[#111A2E] border border-white/5 rounded-xl p-6 mb-6"
                >
                    <ProductSection
                        products={products}
                        setProducts={setProducts}
                    />
                </SectionCard>

                {/* PACKAGE DETAILS */}
                <SectionCard
                    title="Package Details"
                    className="bg-[#111A2E] border border-white/5 rounded-xl p-6 mb-6"
                >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {["weight", "length", "breadth", "height"].map((field) => (
                            <input
                                key={field}
                                className="h-11 rounded-md bg-[#0F172A] border border-white/10 px-4 text-white"
                                placeholder={`${field} ${field === "weight" ? "(kg)" : "(cm)"}`}
                                value={(packageDetails as any)[field]}
                                onChange={(e) =>
                                    handlePackageChange(field as any, e.target.value)
                                }
                            />
                        ))}
                    </div>

                    <div className="mt-3 flex gap-6 text-sm text-slate-300">
                        <span>Volumetric Weight: {volumetricWeight} KG</span>
                        <span>Applicable Weight: {applicableWeight} KG</span>
                    </div>
                </SectionCard>

                {/* PAYMENT METHOD */}
                <div className="bg-[#111A2E] border border-white/5 rounded-xl p-6 mb-6">
                    <h4 className="font-semibold">Payment Method</h4>

                    <div className="mt-3 flex gap-8">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="radio"
                                checked={paymentMethod === "COD"}
                                onChange={() => setPaymentMethod("COD")}
                                className="h-5 w-5 accent-blue-500"
                            />
                            COD
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="radio"
                                checked={paymentMethod === "PREPAID"}
                                onChange={() => setPaymentMethod("PREPAID")}
                                className="h-5 w-5 accent-blue-500"
                            />
                            Prepaid
                        </label>
                    </div>
                </div>

                {/* TOTAL */}
                <div className="mt-6 bg-white text-black rounded-lg p-4 flex justify-between">
                    <span className="font-semibold">Total Order Value</span>
                    <span className="font-bold">₹ {totalOrderValue}</span>
                </div>

                {/* ACTIONS */}
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        onClick={handleCancelOrder}
                        className="h-11 px-6 rounded-md border border-white/20"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={createOrder}
                        disabled={isSubmitting}
                        className="h-11 px-6 rounded-md bg-gradient-to-r from-blue-500 to-violet-500"
                    >
                        {isSubmitting ? "Creating..." : "Create Order"}
                    </button>
                </div>

                {/* ✅ MODAL MUST BE INSIDE RETURN */}
                <AddPickupAddressModal
                    open={showModal}
                    onClose={() => setShowModal(false)}
                    onSuccess={(newAddress) => {
                        setAddresses((prev) => [newAddress, ...prev]);
                        setPickup(newAddress);
                        setShowModal(false);
                    }}
                />
            </div>
        </div>
    );
}