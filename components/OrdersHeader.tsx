"use client";

import { useState } from "react";
import FiltersDrawer from "@/components/orders/FiltersDrawer";
import { Button } from "./ui/button";
import { Filter } from "lucide-react";

type OrdersHeaderProps = {
    onApplyFilters: (filters: any) => void;
    onSearch: (orderNo: string) => void;
};

export default function OrdersHeader({
    onApplyFilters,
    onSearch,
}: OrdersHeaderProps) {
    const [orderNo, setOrderNo] = useState("");

    return (
        <div className="flex items-center gap-3">
            {/* Order No Input */}
            <input
                value={orderNo}
                onChange={(e) => setOrderNo(e.target.value)}
                placeholder="Enter order no"
                className="h-10 px-3 rounded-md bg-white/5 border border-white/10 text-white"
            />

            {/* Search Button */}
            <button
                onClick={() => onSearch(orderNo)}
                className="h-10 px-4 rounded-md bg-blue-500 text-white"
            >
                Search
            </button>

            {/* Filters */}
            <FiltersDrawer onApply={onApplyFilters}>
                <Button className="h-10 px-3 bg-blue-500 hover:bg-blue-600">
                    <Filter className="h-4 w-4" />
                </Button>
            </FiltersDrawer>
        </div>
    );
}
