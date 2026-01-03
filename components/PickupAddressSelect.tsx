"use client";

import { useEffect, useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import {
    MapPin,
    Phone,
    Store,
    Home,
    Building2,
    Search,
} from "lucide-react";
import clsx from "clsx";

type PickupAddress = {
    id: string;
    tag: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
};

const getTagIcon = (tag: string) => {
    const t = tag.toLowerCase();
    if (t.includes("home")) return <Home size={16} />;
    if (t.includes("office")) return <Building2 size={16} />;
    return <Store size={16} />;
};

export default function PickupAddressSelect({
    onSelect,
}: {
    onSelect: (address: PickupAddress) => void;
}) {
    const [query, setQuery] = useState("");
    const [addresses, setAddresses] = useState<PickupAddress[]>([]);
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    // 🔹 Fetch addresses
    useEffect(() => {
        fetch("/api/pickup-address")
            .then((res) => res.json())
            .then((data) => setAddresses(data.data || []));
    }, []);

    // 🔹 Close on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (!wrapperRef.current?.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const filtered = addresses.filter((a) =>
        `${a.tag} ${a.phone} ${a.address}`
            .toLowerCase()
            .includes(query.toLowerCase())
    );

    return (
        <div ref={wrapperRef} className="relative">
            <div className="relative">
                <Input
                    placeholder="Search pickup address"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setOpen(true);
                    }}
                    onFocus={() => setOpen(true)}
                    className="pr-10"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50" size={16} />
            </div>

            {open && filtered.length > 0 && (
                <div className="absolute z-50 mt-2 w-full max-h-72 overflow-y-auto rounded-xl border border-white/10 bg-[#1e293b] shadow-xl">
                    {filtered.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                onSelect(item);
                                setQuery(item.tag);
                                setOpen(false);
                            }}
                            className={clsx(
                                "w-full text-left px-4 py-3 transition border-b border-white/10 last:border-0",
                                "hover:bg-blue-500/10"
                            )}
                        >
                            {/* TAG */}
                            <div className="flex items-center gap-2 font-semibold text-white">
                                {getTagIcon(item.tag)}
                                {item.tag.toUpperCase()}
                            </div>

                            {/* PHONE */}
                            <div className="mt-1 flex items-center gap-2 text-sm text-white/70">
                                <Phone size={14} />
                                {item.phone}
                            </div>

                            {/* ADDRESS */}
                            <div className="mt-1 flex items-start gap-2 text-xs text-white/60">
                                <MapPin size={14} className="mt-0.5" />
                                {item.address}, {item.city} {item.pincode}
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
