"use client";

import { useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import {
  Package,
  DollarSign,
  ShoppingCart,
  ArrowUpRight,
  Clock,
  CheckCircle,
  Truck,
} from "lucide-react";

export default function AdminDashboard() {
  const products = useAdminStore((s) => s.products);
  const orders = useAdminStore((s) => s.orders);
  const isLoading = useAdminStore((s) => s.isLoading);
  const loadAll = useAdminStore((s) => s.loadAll);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-charcoal-light">Loading dashboard...</p>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const shippedOrders = orders.filter((o) => o.status === "shipped").length;
  const deliveredOrders = orders.filter((o) => o.status === "delivered").length;

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      color: "bg-sage/10 text-sage-dark",
    },
    {
      label: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "bg-gold/10 text-gold",
    },
    {
      label: "Total Orders",
      value: orders.length,
      icon: ShoppingCart,
      color: "bg-dusty-rose/10 text-dusty-rose",
    },
    {
      label: "Pending Orders",
      value: pendingOrders,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-charcoal-light">{stat.label}</p>
                <p className="mt-1 text-2xl font-semibold text-charcoal">
                  {stat.value}
                </p>
              </div>
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}
              >
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="font-heading text-lg text-charcoal">Recent Orders</h3>
            <a
              href="/admin/orders"
              className="text-xs text-gold hover:text-gold-light flex items-center gap-1"
            >
              View All <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
          <div className="divide-y divide-gray-100">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between px-6 py-4"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      order.status === "delivered"
                        ? "bg-green-50 text-green-600"
                        : order.status === "shipped"
                          ? "bg-blue-50 text-blue-600"
                          : order.status === "processing"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-gray-50 text-gray-600"
                    }`}
                  >
                    {order.status === "delivered" ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : order.status === "shipped" ? (
                      <Truck className="h-4 w-4" />
                    ) : (
                      <Clock className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal">
                      {order.customer}
                    </p>
                    <p className="text-xs text-charcoal-light">{order.orderId}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-charcoal">
                    ${order.total}
                  </p>
                  <p className="text-xs text-charcoal-light capitalize">
                    {order.status}
                  </p>
                </div>
              </div>
            ))}
            {recentOrders.length === 0 && (
              <div className="px-6 py-8 text-center text-sm text-charcoal-light">
                No orders yet
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          {/* Order Status */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-heading text-lg text-charcoal mb-4">
              Order Status
            </h3>
            <div className="space-y-3">
              {[
                { label: "Pending", count: pendingOrders, color: "bg-amber-400" },
                { label: "Processing", count: orders.filter((o) => o.status === "processing").length, color: "bg-blue-400" },
                { label: "Shipped", count: shippedOrders, color: "bg-indigo-400" },
                { label: "Delivered", count: deliveredOrders, color: "bg-green-400" },
              ].map((status, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${status.color}`} />
                    <span className="text-sm text-charcoal-light">
                      {status.label}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-charcoal">
                    {status.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-heading text-lg text-charcoal mb-4">
              Top Products
            </h3>
            <div className="space-y-3">
              {[...products]
                .sort((a, b) => b.reviewCount - a.reviewCount)
                .slice(0, 5)
                .map((product, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm text-charcoal truncate max-w-[150px]">
                      {product.name}
                    </span>
                    <span className="text-xs text-charcoal-light">
                      {product.reviewCount} reviews
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
