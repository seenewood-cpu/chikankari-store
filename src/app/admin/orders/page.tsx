"use client";

import { useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import {
  Clock,
  CheckCircle,
  Truck,
  Package,
} from "lucide-react";

export default function OrdersPage() {
  const orders = useAdminStore((s) => s.orders);
  const updateOrderStatus = useAdminStore((s) => s.updateOrderStatus);
  const isLoading = useAdminStore((s) => s.isLoading);
  const loadAll = useAdminStore((s) => s.loadAll);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-charcoal-light">Loading orders...</p>
      </div>
    );
  }

  const statusColors = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    processing: "bg-blue-50 text-blue-700 border-blue-200",
    shipped: "bg-indigo-50 text-indigo-700 border-indigo-200",
    delivered: "bg-green-50 text-green-700 border-green-200",
  };

  const statusIcons = {
    pending: Clock,
    processing: Package,
    shipped: Truck,
    delivered: CheckCircle,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-charcoal">Orders</h1>
        <p className="text-sm text-charcoal-light mt-1">
          Manage customer orders and fulfillment
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {(["pending", "processing", "shipped", "delivered"] as const).map(
          (status) => {
            const count = orders.filter((o) => o.status === status).length;
            const Icon = statusIcons[status];
            return (
              <div
                key={status}
                className={`rounded-lg border p-4 ${statusColors[status]}`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium capitalize">
                    {status}
                  </span>
                </div>
                <p className="mt-2 text-2xl font-semibold">{count}</p>
              </div>
            );
          }
        )}
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Items
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Update Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-charcoal">
                  {order.orderId}
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-charcoal">{order.customer}</p>
                  <p className="text-xs text-charcoal-light">{order.email}</p>
                </td>
                <td className="px-6 py-4 text-sm text-charcoal-light">
                  {order.date}
                </td>
                <td className="px-6 py-4 text-sm text-charcoal-light">
                  {order.items}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-charcoal">
                  ${order.total}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${
                      statusColors[order.status]
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(
                        order.id,
                        e.target.value as typeof order.status
                      )
                    }
                    className="border border-gray-300 px-2 py-1 text-xs focus:outline-none focus:border-gold"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-sm text-charcoal-light">
                  No orders yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
