"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
    const [orders, setOrders] = useState<any[]>([]);

    useEffect(() => {
        fetch("/api/orders")
            .then((res) => res.json())
            .then((data) => setOrders(data.data || []));
    }, []);

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-semibold">Forward Orders</h1>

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
        </div>
    );
}
