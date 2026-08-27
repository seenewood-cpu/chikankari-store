"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Image,
  ShoppingCart,
  Settings,
  Store,
  ChevronLeft,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/images", label: "Images", icon: Image },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);
  const logout = useAuthStore((s) => s.logout);
  const checkSession = useAuthStore((s) => s.checkSession);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !isLoginPage) {
      router.push("/admin/login");
    }
  }, [isLoading, isAuthenticated, isLoginPage, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (isLoading || !isAuthenticated) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    router.push("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 w-64 bg-charcoal text-ivory flex flex-col">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-ivory/10">
          <Store className="h-6 w-6 text-gold" />
          <div>
            <h1 className="font-heading text-lg font-semibold">Noor</h1>
            <p className="text-[10px] uppercase tracking-widest text-ivory/50">
              Admin Panel
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm rounded-sm transition-colors ${
                  isActive
                    ? "bg-ivory/10 text-ivory"
                    : "text-ivory/60 hover:text-ivory hover:bg-ivory/5"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Back to site + Logout */}
        <div className="px-3 py-4 border-t border-ivory/10 space-y-1">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 text-xs text-ivory/50 hover:text-ivory transition-colors w-full"
          >
            <LogOut className="h-3 w-3" />
            Sign Out
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2 text-xs text-ivory/50 hover:text-ivory transition-colors"
          >
            <ChevronLeft className="h-3 w-3" />
            Back to Store
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-charcoal capitalize">
              {pathname === "/admin"
                ? "Dashboard"
                : pathname.split("/").pop()?.replace(/-/g, " ")}
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-xs text-charcoal-light">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-charcoal-light hover:text-red-600 hover:bg-red-50 rounded transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
              <div className="h-8 w-8 rounded-full bg-sage/20 flex items-center justify-center">
                <span className="text-xs font-medium text-sage-dark">A</span>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
