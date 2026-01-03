"use client";

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

type Props = {
    open: boolean;
    onClose: () => void;
    pickupAddresses: { tag: string }[]; // ✅ REQUIRED
};

export default function AddPickupAddressModal({
    open,
    onClose,
    pickupAddresses = [],
}: Props) {
    const [loading, setLoading] = useState(false);

    const normalizeTag = (tag: string) => tag.trim().toUpperCase();

    const [errors, setErrors] = useState<{
        tag?: string;
        phone?: string;
        pincode?: string;
    }>({});

    const [form, setForm] = useState({
        tag: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
    });

    // 🔹 HANDLE INPUT CHANGE + VALIDATIONS
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        // 🔹 TAG VALIDATION
        if (name === "tag") {
            const cleanValue = value.replace(/[^a-zA-Z\s]/g, "");
            const normalized = normalizeTag(cleanValue);

            const tagExists = pickupAddresses.some(
                (addr) => normalizeTag(addr.tag) === normalized
            );

            setErrors((prev) => ({
                ...prev,
                tag: tagExists
                    ? "This pickup tag already exists"
                    : cleanValue.trim()
                        ? undefined
                        : "Pickup tag is required",
            }));

            setForm({ ...form, tag: cleanValue });
            return;
        }

        // 🔹 PHONE VALIDATION
        if (name === "phone") {
            const digits = value.replace(/\D/g, "").slice(0, 10);

            setErrors((prev) => ({
                ...prev,
                phone:
                    digits.length === 10
                        ? undefined
                        : "Phone number must be 10 digits",
            }));

            setForm({ ...form, phone: digits });
            return;
        }

        // 🔹 PINCODE VALIDATION
        if (name === "pincode") {
            const digits = value.replace(/\D/g, "").slice(0, 6);

            setErrors((prev) => ({
                ...prev,
                pincode:
                    digits.length === 6
                        ? undefined
                        : "Pincode must be exactly 6 digits",
            }));

            setForm({ ...form, pincode: digits });
            return;
        }

        setForm({ ...form, [name]: value });
    };

    // 🔹 SUBMIT
    const handleSubmit = async () => {
        // 🚫 BLOCK SUBMIT IF ANY ERROR
        if (Object.values(errors).some(Boolean)) {
            toast.error("Please fix errors before saving");
            return;
        }

        // 🚫 REQUIRED FIELD CHECK
        if (
            !form.tag ||
            !form.phone ||
            !form.address ||
            !form.city ||
            !form.state ||
            !form.pincode
        ) {
            toast.error("Please fill all required fields");
            return;
        }

        setLoading(true);

        const res = await fetch("/api/pickup-address", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        const data = await res.json();
        setLoading(false);

        if (!res.ok) {
            toast.error(data.message || "Failed to save address");
            return;
        }

        toast.success("Pickup address added");
        onClose();

        setForm({
            tag: "",
            phone: "",
            address: "",
            city: "",
            state: "",
            pincode: "",
            country: "India",
        });
        setErrors({});
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl bg-[#020617] text-white border border-white/10">
                <DialogHeader>
                    <DialogTitle>Add Pickup Address</DialogTitle>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* TAG */}
                    <div>
                        <Input
                            name="tag"
                            placeholder="Tag (Home / Warehouse)"
                            value={form.tag}
                            onChange={handleChange}
                        />
                        {errors.tag && (
                            <p className="text-sm text-red-500 mt-1">
                                {errors.tag}
                            </p>
                        )}
                    </div>

                    {/* PHONE */}
                    <div>
                        <Input
                            name="phone"
                            placeholder="Phone"
                            value={form.phone}
                            onChange={handleChange}
                        />
                        {errors.phone && (
                            <p className="text-sm text-red-500 mt-1">
                                {errors.phone}
                            </p>
                        )}
                    </div>

                    {/* ADDRESS */}
                    <Input
                        name="address"
                        placeholder="Complete Address"
                        value={form.address}
                        onChange={handleChange}
                        className="md:col-span-2"
                    />

                    <Input
                        name="city"
                        placeholder="City"
                        value={form.city}
                        onChange={handleChange}
                    />
                    <Input
                        name="state"
                        placeholder="State"
                        value={form.state}
                        onChange={handleChange}
                    />

                    {/* PINCODE */}
                    <div>
                        <Input
                            name="pincode"
                            placeholder="Pincode"
                            value={form.pincode}
                            onChange={handleChange}
                        />
                        {errors.pincode && (
                            <p className="text-sm text-red-500 mt-1">
                                {errors.pincode}
                            </p>
                        )}
                    </div>

                    <Input
                        name="country"
                        placeholder="Country"
                        value={form.country}
                        onChange={handleChange}
                    />
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button onClick={handleSubmit} disabled={loading}>
                        {loading ? "Saving..." : "Verify and Save"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
