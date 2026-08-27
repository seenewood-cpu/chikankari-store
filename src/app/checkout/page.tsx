"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Lock } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { convertPrice, formatPrice } from "@/lib/currencies";
import Button from "@/components/ui/Button";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

export default function CheckoutPage() {
  const { items, currency, clearCart } = useCartStore();
  const [step, setStep] = useState<"info" | "payment" | "confirmation">("info");
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    country: "",
    postalCode: "",
    phone: "",
  });

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const displaySubtotal = convertPrice(subtotal, currency);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "info") {
      setStep("payment");
    } else if (step === "payment") {
      // TODO: Integrate with Stripe/payment gateway
      clearCart();
      setStep("confirmation");
    }
  };

  if (items.length === 0 && step !== "confirmation") {
    return (
      <div className="py-20 text-center">
        <h1 className="font-heading text-3xl text-charcoal mb-4">
          Your cart is empty
        </h1>
        <Link href="/shop">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  if (step === "confirmation") {
    return (
      <div className="py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <div className="w-16 h-16 bg-sage/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl">✓</span>
          </div>
          <h1 className="font-heading text-3xl text-charcoal mb-4">
            Order Confirmed
          </h1>
          <p className="text-charcoal-light mb-2">
            Thank you for your order. We&apos;ll send a confirmation email shortly.
          </p>
          <p className="text-xs text-charcoal-light mb-8">
            Order #: NOOR-XXXXXXXX
          </p>
          <Link href="/shop">
            <Button>Continue Shopping</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm text-charcoal-light hover:text-charcoal transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Cart
        </Link>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Checkout Form */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Progress */}
              <div className="flex items-center gap-4 mb-8">
                <div
                  className={`flex items-center gap-2 ${
                    step === "info" ? "text-charcoal" : "text-sage-dark"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                      step === "info"
                        ? "bg-charcoal text-ivory"
                        : "bg-sage/20 text-sage-dark"
                    }`}
                  >
                    1
                  </span>
                  <span className="text-xs uppercase tracking-wider">
                    Information
                  </span>
                </div>
                <div className="h-px flex-1 bg-ivory-dark" />
                <div
                  className={`flex items-center gap-2 ${
                    step === "payment" ? "text-charcoal" : "text-charcoal-light"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                      step === "payment"
                        ? "bg-charcoal text-ivory"
                        : "bg-ivory-dark text-charcoal-light"
                    }`}
                  >
                    2
                  </span>
                  <span className="text-xs uppercase tracking-wider">
                    Payment
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {step === "info" && (
                  <>
                    <div>
                      <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              firstName: e.target.value,
                            })
                          }
                          className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              lastName: e.target.value,
                            })
                          }
                          className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                        Address
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) =>
                            setFormData({ ...formData, city: e.target.value })
                          }
                          className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                          Country
                        </label>
                        <select
                          required
                          value={formData.country}
                          onChange={(e) =>
                            setFormData({ ...formData, country: e.target.value })
                          }
                          className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-sage"
                        >
                          <option value="">Select</option>
                          <option value="US">United States</option>
                          <option value="GB">United Kingdom</option>
                          <option value="AE">UAE</option>
                          <option value="SA">Saudi Arabia</option>
                          <option value="QA">Qatar</option>
                          <option value="KW">Kuwait</option>
                          <option value="IN">India</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                          Postal Code
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.postalCode}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              postalCode: e.target.value,
                            })
                          }
                          className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>

                    <Button type="submit" className="w-full">
                      Continue to Payment
                    </Button>
                  </>
                )}

                {step === "payment" && (
                  <>
                    {/* TODO: Integrate Stripe Elements or payment form */}
                    <div className="bg-cream p-6 border border-ivory-dark">
                      <div className="flex items-center gap-2 mb-4">
                        <Lock className="h-4 w-4 text-sage-dark" />
                        <span className="text-xs font-medium uppercase tracking-wider text-charcoal">
                          Secure Payment
                        </span>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                            Card Number
                          </label>
                          <input
                            type="text"
                            placeholder="4242 4242 4242 4242"
                            className="w-full border border-ivory-dark bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                              Expiry
                            </label>
                            <input
                              type="text"
                              placeholder="MM / YY"
                              className="w-full border border-ivory-dark bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                              CVC
                            </label>
                            <input
                              type="text"
                              placeholder="123"
                              className="w-full border border-ivory-dark bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                            />
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-[11px] text-charcoal-light">
                        TODO: Replace with Stripe Elements for PCI-compliant payment processing.
                        Supports Apple Pay, Google Pay. For GCC customers, consider adding
                        Tabby, Tamara, or Mada payment options.
                      </p>
                    </div>

                    <Button type="submit" className="w-full">
                      Place Order — {formatPrice(displaySubtotal, currency)}
                    </Button>
                  </>
                )}
              </form>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-cream p-6 lg:sticky lg:top-24"
            >
              <h2 className="font-heading text-lg text-charcoal mb-4">
                Order Summary
              </h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex gap-3"
                  >
                    <div className="relative h-16 w-12 bg-ivory-dark overflow-hidden shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-charcoal text-[9px] text-ivory">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-charcoal truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-charcoal-light">
                        {item.color} · {item.size}
                      </p>
                    </div>
                    <p className="text-xs font-medium text-charcoal">
                      {formatPrice(
                        convertPrice(item.price * item.quantity, currency),
                        currency
                      )}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-ivory-dark pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-charcoal-light">Subtotal</span>
                  <span className="text-charcoal">
                    {formatPrice(displaySubtotal, currency)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-charcoal-light">Shipping</span>
                  <span className="text-charcoal-light text-xs">
                    {subtotal >= 300 ? "Free" : "Calculated next"}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-medium border-t border-ivory-dark pt-2">
                  <span className="text-charcoal">Total</span>
                  <span className="text-charcoal">
                    {formatPrice(displaySubtotal, currency)}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
