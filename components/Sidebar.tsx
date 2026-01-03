"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Image from "next/image";

const navItems = [
    { name: "Dashboard", href: "/" },
    { name: "Orders", href: "/orders" },
    { name: "Create Order", href: "/create-order" },
    { name: "Pickup Address", href: "/pickup-address" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-[#020617] border-r border-white/10 px-5 py-6">
            <div className="mb-8">
                <Image
                    src="/logo/shypbuddy-logo.png"
                    alt="ShypBUDDY"
                    width={140}
                    height={40}
                />
                <p className="text-xs text-white/50 mt-1">Seller Dashboard</p>
            </div>

            <nav className="space-y-1">
                {navItems.map((item) => {
                    const active =
                        pathname === item.href ||
                        pathname.startsWith(item.href + "/");

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={clsx(
                                "block rounded-md px-4 py-2 text-sm transition",
                                active
                                    ? "bg-white text-black"
                                    : "text-white/70 hover:bg-white/10"
                            )}
                        >
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
