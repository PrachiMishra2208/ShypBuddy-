"use client";

import { useEffect, useState } from "react";
import { DatePicker } from "@/components/date-picker";

export default function OrderSection() {
    const [fromDate, setFromDate] = useState<Date | undefined>();
    const [toDate, setToDate] = useState<Date | undefined>();

    useEffect(() => {
        fetchOrders();
    }, [fromDate, toDate]);

    async function fetchOrders() {
        const params = new URLSearchParams();

        if (fromDate) params.append("fromDate", fromDate.toISOString());
        if (toDate) params.append("toDate", toDate.toISOString());

        await fetch(`/api/orders?${params.toString()}`);
    }

    return (
        <div className="flex gap-4">
            <DatePicker date={fromDate} setDate={setFromDate} placeholder="From date" />
            <DatePicker date={toDate} setDate={setToDate} placeholder="To date" />
        </div>
    );
}
