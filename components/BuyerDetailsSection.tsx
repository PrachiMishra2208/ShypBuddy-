"use client";

import { Input } from "@/components/ui/input";

export default function BuyerDetailsSection({
    form,
    setForm,
    errors,
    setErrors,
}: any) {
    return (
        <>
            {/* ================= BUYER DETAILS ================= */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

                {/* Buyer Name */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm">
                        Buyer Name <span className="text-red-500">*</span>
                    </label>

                    <Input
                        placeholder="Enter buyer name"
                        value={form.buyerName || ""}
                        onChange={(e) => {
                            const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                            setForm({ ...form, buyerName: value });

                            if (value && value.length < 2) {
                                setErrors({ ...errors, buyerName: "Name must be at least 2 characters" });
                            } else {
                                const { buyerName, ...rest } = errors;
                                setErrors(rest);
                            }
                        }}
                        onBlur={() => {
                            if (!form.buyerName) {
                                setErrors({ ...errors, buyerName: "Buyer name is required" });
                            }
                        }}
                    />

                    {errors.buyerName && (
                        <p className="text-sm text-red-500">{errors.buyerName}</p>
                    )}
                </div>

                {/* Buyer Phone */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm">
                        Phone Number <span className="text-red-500">*</span>
                    </label>

                    <Input
                        placeholder="Enter phone number"
                        value={form.buyerPhone || ""}
                        inputMode="numeric"
                        maxLength={10}
                        onChange={(e) => {
                            const value = e.target.value.replace(/[^0-9]/g, "");
                            setForm({ ...form, buyerPhone: value });

                            if (value && value.length !== 10) {
                                setErrors({ ...errors, buyerPhone: "Phone number must be 10 digits" });
                            } else {
                                const { buyerPhone, ...rest } = errors;
                                setErrors(rest);
                            }
                        }}
                        onBlur={() => {
                            if (!form.buyerPhone) {
                                setErrors({ ...errors, buyerPhone: "Phone number is required" });
                            }
                        }}
                    />

                    {errors.buyerPhone && (
                        <p className="text-sm text-red-500">{errors.buyerPhone}</p>
                    )}
                </div>

                {/* Alternate Phone */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm">Alternate Phone</label>

                    <Input
                        placeholder="Optional"
                        value={form.buyerAltPhone || ""}
                        inputMode="numeric"
                        maxLength={10}
                        onChange={(e) => {
                            const value = e.target.value.replace(/[^0-9]/g, "");
                            setForm({ ...form, buyerAltPhone: value });

                            if (value && value.length !== 10) {
                                setErrors({ ...errors, buyerAltPhone: "Alternate phone must be 10 digits" });
                            } else {
                                const { buyerAltPhone, ...rest } = errors;
                                setErrors(rest);
                            }
                        }}
                    />

                    {errors.buyerAltPhone && (
                        <p className="text-sm text-red-500">{errors.buyerAltPhone}</p>
                    )}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm">Email</label>

                    <Input
                        placeholder="Enter email"
                        value={form.buyerEmail || ""}
                        onChange={(e) => {
                            const value = e.target.value;
                            setForm({ ...form, buyerEmail: value });

                            if (value && !/^\S+@\S+\.\S+$/.test(value)) {
                                setErrors({ ...errors, buyerEmail: "Invalid email address" });
                            } else {
                                const { buyerEmail, ...rest } = errors;
                                setErrors(rest);
                            }
                        }}
                    />

                    {errors.buyerEmail && (
                        <p className="text-sm text-red-500">{errors.buyerEmail}</p>
                    )}
                </div>
            </div>

            {/* ================= BUYER ADDRESS ================= */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">

                {/* Address */}
                <div className="flex flex-col gap-1 md:col-span-2">
                    <label className="text-sm">
                        Address <span className="text-red-500">*</span>
                    </label>

                    <Input
                        placeholder="Enter full address"
                        value={form.buyerAddress || ""}
                        onChange={(e) => {
                            const value = e.target.value.trimStart();
                            setForm({ ...form, buyerAddress: value });

                            if (value && value.length < 5) {
                                setErrors({ ...errors, buyerAddress: "Address is too short" });
                            } else {
                                const { buyerAddress, ...rest } = errors;
                                setErrors(rest);
                            }
                        }}
                        onBlur={() => {
                            if (!form.buyerAddress) {
                                setErrors({ ...errors, buyerAddress: "Address is required" });
                            }
                        }}
                    />

                    {errors.buyerAddress && (
                        <p className="text-sm text-red-500">{errors.buyerAddress}</p>
                    )}
                </div>

                {/* Pincode */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm">
                        Buyer’s Pincode <span className="text-red-500">*</span>
                    </label>

                    <Input
                        placeholder="Enter buyer's pincode"
                        value={form.buyerPincode || ""}
                        inputMode="numeric"
                        maxLength={6}
                        onChange={(e) => {
                            const value = e.target.value.replace(/[^0-9]/g, "");
                            setForm({ ...form, buyerPincode: value });

                            if (value && value.length !== 6) {
                                setErrors({
                                    ...errors,
                                    buyerPincode: "Pincode must contain exactly 6 digits",
                                });
                            } else {
                                const { buyerPincode, ...rest } = errors;
                                setErrors(rest);
                            }
                        }}
                        onBlur={() => {
                            if (!form.buyerPincode) {
                                setErrors({ ...errors, buyerPincode: "Pincode is required" });
                            }
                        }}
                    />

                    {errors.buyerPincode && (
                        <p className="text-sm text-red-500">{errors.buyerPincode}</p>
                    )}
                </div>

                {/* City */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm">
                        City <span className="text-red-500">*</span>
                    </label>

                    <Input
                        placeholder="City"
                        value={form.buyerCity || ""}
                        onChange={(e) => {
                            const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                            setForm({ ...form, buyerCity: value });

                            if (value && value.length < 2) {
                                setErrors({ ...errors, buyerCity: "City is required" });
                            } else {
                                const { buyerCity, ...rest } = errors;
                                setErrors(rest);
                            }
                        }}
                        onBlur={() => {
                            if (!form.buyerCity) {
                                setErrors({ ...errors, buyerCity: "City is required" });
                            }
                        }}
                    />

                    {errors.buyerCity && (
                        <p className="text-sm text-red-500">{errors.buyerCity}</p>
                    )}
                </div>

                {/* State */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm">
                        State <span className="text-red-500">*</span>
                    </label>

                    <Input
                        placeholder="State"
                        value={form.buyerState || ""}
                        onChange={(e) => {
                            const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                            setForm({ ...form, buyerState: value });

                            if (value && value.length < 2) {
                                setErrors({ ...errors, buyerState: "State is required" });
                            } else {
                                const { buyerState, ...rest } = errors;
                                setErrors(rest);
                            }
                        }}
                        onBlur={() => {
                            if (!form.buyerState) {
                                setErrors({ ...errors, buyerState: "State is required" });
                            }
                        }}
                    />

                    {errors.buyerState && (
                        <p className="text-sm text-red-500">{errors.buyerState}</p>
                    )}
                </div>
            </div>
        </>
    );
}
