"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const CATEGORIES = [
    "Electronics",
    "Clothing",
    "Books",
    "Home",
    "Beauty",
    "Other",
];

export default function ProductSection({
    products,
    setProducts,
}: {
    products: any[];
    setProducts: (p: any[]) => void;
}) {
    const [form, setForm] = useState({
        name: "",
        category: "",
        sku: "",
        hsn: "",
        quantity: 1,
        unitPrice: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleCancel = () => {
        setForm({
            name: "",
            category: "",
            sku: "",
            hsn: "",
            quantity: 1,
            unitPrice: "",
        });
        setErrors({});
    };

    /* ---------------- VALIDATION ---------------- */

    const validate = () => {
        const e: Record<string, string> = {};

        if (!form.name.trim()) e.name = "Product name is required";
        if (!form.category) e.category = "Category is required";

        if (!form.unitPrice || Number(form.unitPrice) <= 0) {
            e.unitPrice = "Unit price must be greater than 0";
        }

        if (form.quantity < 1) {
            e.quantity = "Quantity cannot be less than 1";
        }

        if (form.hsn && !/^\d{4,8}$/.test(form.hsn)) {
            e.hsn = "HSN must be 4–8 digits";
        }

        if (form.sku && !/^[a-zA-Z0-9-_]+$/.test(form.sku)) {
            e.sku = "SKU must be alphanumeric";
        }

        setErrors(e);
        return Object.keys(e).length === 0;
    };

    /* ---------------- HANDLERS ---------------- */

    const handleAddProduct = () => {
        if (!validate()) return;

        const product = {
            name: form.name.trim(),
            category: form.category,
            sku: form.sku || null,
            hsn: form.hsn || null,
            quantity: form.quantity,
            unitPrice: Number(form.unitPrice),
            totalPrice: form.quantity * Number(form.unitPrice),
        };

        setProducts([...products, product]);

        // reset
        setForm({
            name: "",
            category: "",
            sku: "",
            hsn: "",
            quantity: 1,
            unitPrice: "",
        });
        setErrors({});
    };

    const removeProduct = (index: number) => {
        setProducts(products.filter((_, i) => i !== index));
    };

    /* ---------------- UI ---------------- */

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Product Name */}
                <div>
                    <Input
                        placeholder="Product Name *"
                        value={form.name}
                        onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                        }
                    />
                    {errors.name && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* Category */}
                {/* Category */}
                <div>
                    <Select
                        value={form.category}
                        onValueChange={(value) =>
                            setForm({ ...form, category: value })
                        }
                    >
                        <SelectTrigger className="w-full bg-[#020617] border border-white/20 text-white">
                            <SelectValue placeholder="Select Category *" />
                        </SelectTrigger>

                        <SelectContent className="bg-[#020617] text-white border border-white/10">
                            {CATEGORIES.map((c) => (
                                <SelectItem
                                    key={c}
                                    value={c}
                                    className="focus:bg-white/10 focus:text-white cursor-pointer"
                                >
                                    {c}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {errors.category && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.category}
                        </p>
                    )}
                </div>

                {/* SKU */}
                <div>
                    <Input
                        placeholder="SKU"
                        value={form.sku}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                sku: e.target.value.replace(
                                    /[^a-zA-Z0-9-_]/g,
                                    ""
                                ),
                            })
                        }
                    />
                    {errors.sku && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.sku}
                        </p>
                    )}
                </div>

                {/* Unit Price */}
                <div>
                    <Input
                        placeholder="Unit Price *"
                        inputMode="numeric"
                        value={form.unitPrice}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                unitPrice: e.target.value.replace(
                                    /[^0-9.]/g,
                                    ""
                                ),
                            })
                        }
                    />
                    {errors.unitPrice && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.unitPrice}
                        </p>
                    )}
                </div>
            </div>

            {/* HSN + Quantity */}
            <div className="flex items-center gap-4 mt-4">
                <div>
                    <Input
                        placeholder="HSN Code"
                        value={form.hsn}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                hsn: e.target.value.replace(/\D/g, ""),
                            })
                        }
                    />
                    {errors.hsn && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.hsn}
                        </p>
                    )}
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        onClick={() =>
                            setForm({
                                ...form,
                                quantity: Math.max(1, form.quantity - 1),
                            })
                        }
                    >
                        −
                    </Button>

                    <Input
                        className="w-16 text-center"
                        value={form.quantity}
                        readOnly
                    />

                    <Button
                        variant="outline"
                        onClick={() =>
                            setForm({
                                ...form,
                                quantity: form.quantity + 1,
                            })
                        }
                    >
                        +
                    </Button>
                </div>

                {errors.quantity && (
                    <p className="text-red-500 text-xs">{errors.quantity}</p>
                )}
            </div>

            {/* Add Button */}
            <Button className="mt-5" onClick={handleAddProduct}>
                + Add Product
            </Button>
            <Button variant="outline" onClick={handleCancel}></Button>

            {/* Added Products */}
            {products.length > 0 && (
                <div className="mt-6 space-y-3">
                    {products.map((p, i) => (
                        <div
                            key={i}
                            className="flex justify-between items-center border border-white/10 rounded-md p-3"
                        >
                            <div>
                                <p className="font-semibold">{p.name}</p>
                                <p className="text-sm opacity-70">
                                    {p.category} · Qty {p.quantity}
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <p>₹ {p.totalPrice}</p>
                                <button
                                    className="text-red-400 text-sm"
                                    onClick={() => removeProduct(i)}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}
