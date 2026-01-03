"use client";

import { useEffect, useState } from "react";
import { da } from "zod/v4/locales";

export default function OrdersPage() {
    const [orders, setOrders] = useState<any[]>([]);
    const [orderNo, setOrderNo] = useState("");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const LIMIT = 10;

    const fetchOrders = async (pageNumber = page) => {
        try {
            const params = new URLSearchParams();

            if (orderNo) params.append("orderNo", orderNo);
            params.append("sort", sortOrder);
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

    // Load orders on page load
    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-semibold">Forward Orders</h1>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-end">
                {/* Order No */}
                <div>
                    <label className="text-sm opacity-70">Order No</label>
                    <input
                        type="text"
                        value={orderNo}
                        onChange={(e) => setOrderNo(e.target.value)}
                        placeholder="Enter order no"
                        className="block h-10 px-3 rounded-md bg-black/5 border border-white/10"
                    />
                </div>

                {/* Date Sort */}
                <div>
                    <label className="text-sm opacity-70">Date</label>
                    <select
                        value={sortOrder}
                        onChange={(e) =>
                            setSortOrder(e.target.value as "asc" | "desc")
                        }
                        className="block h-10 px-3 rounded-md bg-black border border-white/10"
                    >
                        <option value="desc">Newest first</option>
                        <option value="asc">Oldest first</option>
                    </select>
                </div>

                {/* Search Button */}
                <button onClick={() => fetchOrders(1)}>
                    Search
                </button>

            </div>

            {/* Orders Table */}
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
                            <tr
                                key={order.id}
                                className="border-t border-white/10"
                            >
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

            {/*Pagination*/}
            <div className="flex justify-end items-center gap-3 mt-4">
                <button disabled={page === 1}
                    onClick={() => fetchOrders(page - 1)}
                    className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-40">
                    Prev</button>
                <span className="text-sm opacity-70">
                    Page{page} of {totalPages}
                </span>
                <button disabled={page === totalPages}
                    onClick={() => fetchOrders(page + 1)}
                    className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-40">
                    Next

                </button>



            </div>
        </div>
    );
}
