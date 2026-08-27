"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { currencies, type Currency } from "@/lib/currencies";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/collections/bridal-chikankari", label: "Bridal" },
  { href: "/collections/everyday-elegance", label: "Everyday" },
  { href: "/our-craft", label: "Our Craft" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const { currency, setCurrency, totalItems } =
    useCartStore();

  return (
    <header className="fixed top-0 z-50 w-full bg-ivory/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Mobile menu button */}
        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-widest text-charcoal-light transition-colors hover:text-charcoal"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Logo */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 font-heading text-2xl font-semibold text-charcoal z-10"
          aria-label="Noor - Home"
        >
          Noor
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          {/* Currency switcher */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center gap-1 text-xs uppercase tracking-wider text-charcoal-light hover:text-charcoal"
            >
              {currency}
            </button>
            <AnimatePresence>
              {currencyOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-full mt-2 w-32 bg-ivory shadow-lg border border-ivory-dark"
                >
                  {(Object.keys(currencies) as Currency[]).map((code) => (
                    <button
                      key={code}
                      onClick={() => {
                        setCurrency(code);
                        setCurrencyOpen(false);
                      }}
                      className={`block w-full px-4 py-2 text-left text-xs uppercase tracking-wider hover:bg-ivory-dark ${
                        currency === code ? "text-gold font-medium" : "text-charcoal-light"
                      }`}
                    >
                      {code} — {currencies[code].symbol}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button aria-label="Search" className="text-charcoal-light hover:text-charcoal">
            <Search className="h-5 w-5" />
          </button>

          <Link
            href="/cart"
            className="relative text-charcoal-light hover:text-charcoal"
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalItems() > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-medium text-charcoal">
                {totalItems()}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-ivory-dark"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-medium uppercase tracking-widest text-charcoal-light"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-4 pt-4 border-t border-ivory-dark">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="text-xs uppercase tracking-wider bg-transparent text-charcoal-light"
                >
                  {(Object.keys(currencies) as Currency[]).map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
