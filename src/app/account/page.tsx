"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Package, Heart, MapPin, LogOut } from "lucide-react";
import Button from "@/components/ui/Button";

const tabs = [
  { id: "orders", label: "Order History", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "addresses", label: "Addresses", icon: MapPin },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("orders");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="py-12 sm:py-16">
        <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <User className="h-12 w-12 text-sage mx-auto mb-4" />
            <h1 className="font-heading text-3xl text-charcoal mb-4">
              Your Account
            </h1>
            <p className="text-sm text-charcoal-light mb-8">
              Sign in to view your orders, manage your wishlist, and more.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsLoggedIn(true);
              }}
              className="space-y-4"
            >
              <input
                type="email"
                placeholder="Email address"
                className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
              />
              <Button type="submit" className="w-full">
                Sign In
              </Button>
            </form>

            <p className="mt-6 text-xs text-charcoal-light">
              Don&apos;t have an account?{" "}
              <button className="text-gold hover:text-gold-light transition-colors underline">
                Create one
              </button>
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-heading text-3xl text-charcoal">My Account</h1>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-2 text-xs text-charcoal-light hover:text-charcoal transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>

        <div className="flex gap-8 border-b border-ivory-dark mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 pb-4 text-xs uppercase tracking-wider transition-colors border-b-2 -mb-[1px] ${
                activeTab === tab.id
                  ? "border-charcoal text-charcoal"
                  : "border-transparent text-charcoal-light hover:text-charcoal"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "orders" && (
          <div className="text-center py-20">
            <Package className="h-12 w-12 text-ivory-dark mx-auto mb-4" />
            <p className="text-charcoal-light">
              No orders yet. Start shopping to see your order history here.
            </p>
          </div>
        )}

        {activeTab === "wishlist" && (
          <div className="text-center py-20">
            <Heart className="h-12 w-12 text-ivory-dark mx-auto mb-4" />
            <p className="text-charcoal-light">
              Your wishlist is empty. Save your favorite pieces for later.
            </p>
          </div>
        )}

        {activeTab === "addresses" && (
          <div className="text-center py-20">
            <MapPin className="h-12 w-12 text-ivory-dark mx-auto mb-4" />
            <p className="text-charcoal-light mb-4">
              No saved addresses. Add one for faster checkout.
            </p>
            <Button variant="outline" size="sm">
              Add Address
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
