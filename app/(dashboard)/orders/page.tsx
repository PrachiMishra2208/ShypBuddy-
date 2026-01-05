"use client";

import { useEffect, useState } from "react";
import OrdersHeader from "@/components/OrdersHeader";

type OrderFilters = {
    sort?: "asc" | "desc";
    paymentMode?: string;
    sku?: string;
    hsn?: string;
    tag?: string;
    fromDate?: string;
    toDate?: string;
};



export default function OrdersPage() {

    const [orders, setOrders] = useState<any[]>([]);
    const [orderNo, setOrderNo] = useState("");
    const [filters, setFilters] = useState<OrderFilters>({});
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const LIMIT = 10;

    const fetchOrders = async (pageNumber = page) => {
        try {
            const params = new URLSearchParams();

            // existing filters
            if (orderNo) params.append("orderNo", orderNo);

            // drawer filters
            if (filters.sort) params.append("sort", filters.sort);
            if (filters.paymentMode) params.append("paymentMode", filters.paymentMode);
            if (filters.sku) params.append("sku", filters.sku);
            if (filters.hsn) params.append("hsn", filters.hsn);
            if (filters.tag) params.append("tag", filters.tag);
            if (filters.fromDate) params.append("fromDate", filters.fromDate);
            if (filters.toDate) params.append("toDate", filters.toDate);

            // pagination
            params.append("page", pageNumber.toString());
            params.append("limit", LIMIT.toString());

            const res = await fetch(`/api/orders?${params.toString()}`);
            const data = await res.json();

            setOrders(data.data.orders || []);
            setTotalPages(data.data.pagination.totalPages);
            setPage(pageNumber);
        } catch (error) {
            console.error("Failed to fetch orders", error);
        }
    };

    // initial load + refetch on filters
    useEffect(() => {
        fetchOrders(1);
    }, [filters]);

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-semibold">Forward Orders</h1>

            {/* HEADER WITH FILTER ICON */}
            <OrdersHeader
                onApplyFilters={(appliedFilters) => setFilters(appliedFilters)}
                onSearch={(value) => {
                    setOrderNo(value);
                    fetchOrders(1);
                }}
            />



            {/* ORDERS TABLE */}
            <div className="bg-white/5 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-white/10">
                        <tr>
                            <th className="p-3 text-left">Order No</th>
                            <th className="p-3 text-left">Customer</th>
                            <th className="p-3 text-left">Payment</th>
                            <th className="p-3 text-left">Package</th>
                            <th className="p-3 text-left">Pickup</th>
                            <th className="p-3 text-left">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id} className="border-t border-white/10">
                                <td className="p-3">{order.orderNo}</td>

                                <td className="p-3">
                                    {order.buyer.name}
                                    <br />
                                    <span className="opacity-60">
                                        {order.buyer.phone}
                                    </span>
                                </td>

                                <td className="p-3">
                                    ₹ {order.totalOrderValue}
                                    <br />
                                    <span className="text-green-400">
                                        {order.paymentMethod}
                                    </span>
                                </td>

                                <td className="p-3">
                                    wt {order.volumetricWeight} kg
                                </td>

                                <td className="p-3">
                                    {order.pickupAddress.tag.toLowerCase()}
                                </td>

                                <td className="p-3">
                                    <span className="px-2 py-1 rounded bg-yellow-500/20 text-yellow-400">
                                        {order.orderStatus}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* PAGINATION */}
            <div className="flex justify-end items-center gap-3 mt-4">
                <button
                    disabled={page === 1}
                    onClick={() => fetchOrders(page - 1)}
                    className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-40"
                >
                    Prev
                </button>

                <span className="text-sm opacity-70">
                    Page {page} of {totalPages}
                </span>

                <button
                    disabled={page === totalPages}
                    onClick={() => fetchOrders(page + 1)}
                    className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-40"
                >
                    Next
                </button>
            </div>
        </div>
    );
}
