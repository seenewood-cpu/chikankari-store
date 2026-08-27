"use client";

import ImageWithFallback from "@/components/ui/ImageWithFallback";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, X, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { convertPrice, formatPrice } from "@/lib/currencies";
import Button from "@/components/ui/Button";

export default function CartPage() {
  const { items, removeItem, updateQuantity, currency } = useCartStore();

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const displaySubtotal = convertPrice(subtotal, currency);

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-heading text-4xl font-light text-charcoal mb-4">
            Your Cart
          </h1>
          <p className="text-charcoal-light mb-8">
            Your cart is empty. Discover our handcrafted collection.
          </p>
          <Link href="/shop">
            <Button>
              Continue Shopping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl font-light text-charcoal mb-12"
        >
          Your Cart
        </motion.h1>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item, i) => (
              <motion.div
                key={`${item.productId}-${item.size}-${item.color}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 border-b border-ivory-dark pb-6"
              >
                <Link
                  href={`/product?slug=${item.slug}`}
                  className="relative h-40 w-32 shrink-0 bg-ivory-dark overflow-hidden"
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={`/product?slug=${item.slug}`}
                        className="font-heading text-lg font-medium text-charcoal hover:text-sage-dark transition-colors"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-charcoal-light mt-1">
                        {item.color} · {item.size}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        removeItem(item.productId, item.size, item.color)
                      }
                      className="text-charcoal-light hover:text-charcoal transition-colors"
                      aria-label="Remove item"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center border border-ivory-dark">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.size,
                            item.color,
                            item.quantity - 1
                          )
                        }
                        className="px-2 py-1 text-charcoal-light hover:text-charcoal"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-3 text-sm font-medium text-charcoal">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.size,
                            item.color,
                            item.quantity + 1
                          )
                        }
                        className="px-2 py-1 text-charcoal-light hover:text-charcoal"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="text-sm font-medium text-charcoal">
                      {formatPrice(
                        convertPrice(item.price * item.quantity, currency),
                        currency
                      )}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:sticky lg:top-24 lg:self-start bg-cream p-8"
          >
            <h2 className="font-heading text-xl text-charcoal mb-6">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-charcoal-light">Subtotal</span>
                <span className="text-charcoal font-medium">
                  {formatPrice(displaySubtotal, currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-light">Shipping</span>
                <span className="text-charcoal-light text-xs">
                  {subtotal >= 300 ? "Free" : "Calculated at checkout"}
                </span>
              </div>
              <div className="border-t border-ivory-dark pt-3 flex justify-between">
                <span className="font-medium text-charcoal">Total</span>
                <span className="font-medium text-charcoal">
                  {formatPrice(displaySubtotal, currency)}
                </span>
              </div>
            </div>

            {subtotal < 300 && (
              <p className="mt-4 text-xs text-center text-sage-dark bg-sage/10 p-3">
                Add {formatPrice(convertPrice(300 - subtotal, currency), currency)} more for free shipping
              </p>
            )}

            <Link href="/checkout" className="mt-6 block">
              <Button className="w-full">
                Proceed to Checkout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>

            <Link
              href="/shop"
              className="mt-4 block text-center text-xs text-charcoal-light hover:text-charcoal transition-colors"
            >
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
