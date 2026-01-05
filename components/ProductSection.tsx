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

/* ---------------- TYPES ---------------- */

export type Product = {
    name: string;
    category: string;
    sku?: string | null;
    hsn?: string | null;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
};

type ProductSectionProps = {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
};

/* ---------------- CONSTANTS ---------------- */

const CATEGORIES = [
    "Electronics",
    "Beauty",
    "Home",
    "Fashion",
    "Books",
    "Other",
];

/* ---------------- COMPONENT ---------------- */

export default function ProductSection({
    products,
    setProducts,
}: ProductSectionProps) {
    const [form, setForm] = useState({
        name: "",
        category: "",
        sku: "",
        hsn: "",
        quantity: 1,
        unitPrice: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    /* ---------- VALIDATION ---------- */
    const validate = () => {
        const e: Record<string, string> = {};

        if (!form.name.trim()) e.name = "Product name is required";
        if (!form.category) e.category = "Category is required";
        if (!form.unitPrice || Number(form.unitPrice) <= 0)
            e.unitPrice = "Price must be greater than 0";
        if (form.quantity < 1) e.quantity = "Quantity must be at least 1";
        if (form.hsn && !/^\d{4,8}$/.test(form.hsn))
            e.hsn = "HSN must be 4–8 digits";

        setErrors(e);
        return Object.keys(e).length === 0;
    };

    /* ---------- ADD PRODUCT ---------- */
    const addProduct = () => {
        if (!validate()) return;

        const product: Product = {
            name: form.name.trim(),
            category: form.category,
            sku: form.sku || null,
            hsn: form.hsn || null,
            quantity: form.quantity,
            unitPrice: Number(form.unitPrice),
            totalPrice: form.quantity * Number(form.unitPrice),
        };

        setProducts((prev) => [...prev, product]);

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

    /* ---------- REMOVE PRODUCT ---------- */
    const removeProduct = (index: number) => {
        setProducts((prev) => prev.filter((_, i) => i !== index));
    };

    /* ---------- UI ---------- */
    return (
        <div className="space-y-6">
            {/* FORM */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                    <Input
                        placeholder="Product name *"
                        value={form.name}
                        onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                        }
                    />
                    {errors.name && (
                        <p className="text-red-400 text-xs mt-1">
                            {errors.name}
                        </p>
                    )}
                </div>

                <div>
                    <Select
                        value={form.category}
                        onValueChange={(value) =>
                            setForm({ ...form, category: value })
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Category *" />
                        </SelectTrigger>
                        <SelectContent>
                            {CATEGORIES.map((c) => (
                                <SelectItem key={c} value={c}>
                                    {c}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {errors.category && (
                        <p className="text-red-400 text-xs mt-1">
                            {errors.category}
                        </p>
                    )}
                </div>

                <Input
                    placeholder="SKU"
                    value={form.sku}
                    onChange={(e) =>
                        setForm({ ...form, sku: e.target.value })
                    }
                />

                <div>
                    <Input
                        placeholder="Unit price *"
                        value={form.unitPrice}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                unitPrice: e.target.value.replace(/\D/g, ""),
                            })
                        }
                    />
                    {errors.unitPrice && (
                        <p className="text-red-400 text-xs mt-1">
                            {errors.unitPrice}
                        </p>
                    )}
                </div>
            </div>

            {/* HSN + QTY */}
            <div className="flex gap-4 items-center">
                <div>
                    <Input
                        placeholder="HSN"
                        value={form.hsn}
                        onChange={(e) =>
                            setForm({ ...form, hsn: e.target.value })
                        }
                    />
                    {errors.hsn && (
                        <p className="text-red-400 text-xs mt-1">
                            {errors.hsn}
                        </p>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        type="button"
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
                        type="button"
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
            </div>

            {/* ADD BUTTON */}
            <Button onClick={addProduct}>Add Product</Button>

            {/* PRODUCT LIST */}
            {products.length > 0 && (
                <div className="space-y-3">
                    {products.map((p, i) => (
                        <div
                            key={i}
                            className="flex justify-between items-center rounded-lg border border-white/10 p-4"
                        >
                            <div>
                                <p className="font-semibold">{p.name}</p>
                                <p className="text-sm opacity-70">
                                    {p.category} · Qty {p.quantity}
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <span>₹ {p.totalPrice}</span>
                                <button
                                    className="text-red-400 text-sm hover:underline"
                                    onClick={() => removeProduct(i)}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
