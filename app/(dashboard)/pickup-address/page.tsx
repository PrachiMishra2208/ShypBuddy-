"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function PickupAddressPage() {
    const [addresses, setAddresses] = useState<any[]>([]);

    useEffect(() => {
        fetch("/api/pickup-address")
            .then((res) => res.json())
            .then((data) => setAddresses(data.data || []));
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold">Address List</h1>
                <Button>Add Address</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {addresses.map((addr) => (
                    <div
                        key={addr.id}
                        className="bg-white/5 border border-white/10 rounded-lg p-4"
                    >
                        <h2 className="font-bold text-lg">
                            {addr.tag.toUpperCase()}
                        </h2>

                        <p className="text-sm opacity-70 mt-1">
                            {addr.address}, {addr.city}
                        </p>

                        <p className="text-sm mt-2 font-medium">
                            📞 {addr.phone}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
