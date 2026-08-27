"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Star, ChevronDown, Truck, Shield, RotateCcw } from "lucide-react";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { useProducts } from "@/lib/hooks";
import { reviews } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { convertPrice, formatPrice } from "@/lib/currencies";
import Button from "@/components/ui/Button";

export default function ProductPageClient({ slug }: { slug: string }) {
  const products = useProducts();
  const product = products.find((p) => p.slug === slug);
  const currency = useCartStore((s) => s.currency);
  const addItem = useCartStore((s) => s.addItem);

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [customSize, setCustomSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h1 className="font-heading text-3xl text-charcoal">Product Not Found</h1>
        <Link href="/shop" className="mt-4 inline-block">
          <Button variant="outline">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  const displayPrice = convertPrice(product.price, currency);
  const hasDiscount = product.compareAtPrice
    ? convertPrice(product.compareAtPrice, currency)
    : null;
  const productReviews = reviews.filter((r) => r.productId === product.id);

  const handleAddToCart = () => {
    const finalSize = selectedSize === "Custom" ? customSize : selectedSize;
    if (!finalSize || !selectedColor) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: finalSize,
      color: selectedColor,
    });
  };

  const accordions = [
    {
      id: "details",
      title: "Product Details",
      content: (
        <div className="text-sm text-charcoal-light space-y-2">
          <p><strong>Fabric:</strong> {product.fabric}</p>
          <p><strong>Embroidery:</strong> {product.embroideryStyle} work</p>
          <p><strong>Handwork Hours:</strong> Approximately {product.hoursOfHandwork} hours</p>
          <p><strong>Colors:</strong> {product.colors.join(", ")}</p>
        </div>
      ),
    },
    {
      id: "care",
      title: "Care Instructions",
      content: (
        <div className="text-sm text-charcoal-light space-y-2">
          <p>• Hand wash or dry clean recommended</p>
          <p>• Use mild detergent in cold water</p>
          <p>• Do not bleach or tumble dry</p>
          <p>• Iron on low heat with cloth barrier</p>
          <p>• Store in a breathable garment bag</p>
        </div>
      ),
    },
    {
      id: "shipping",
      title: "Shipping & Returns",
      content: (
        <div className="text-sm text-charcoal-light space-y-2">
          <p>• Free worldwide shipping on orders over $300</p>
          <p>• USA: 5-7 business days</p>
          <p>• UK: 7-10 business days</p>
          <p>• GCC: 7-12 business days</p>
          <p>• 14-day return policy for unworn items</p>
        </div>
      ),
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[3/4] bg-ivory-dark overflow-hidden">
              <ImageWithFallback
                src={product.images[selectedImage]}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {product.isNew && (
                <span className="absolute left-4 top-4 bg-gold px-3 py-1 text-xs font-medium uppercase tracking-wider text-charcoal">
                  New
                </span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="mt-4 flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative h-20 w-20 overflow-hidden ${
                      selectedImage === i
                        ? "ring-2 ring-gold"
                        : "ring-1 ring-ivory-dark"
                    }`}
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.floor(product.rating)
                        ? "fill-gold text-gold"
                        : "text-ivory-dark"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-charcoal-light">
                ({product.reviewCount} reviews)
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl font-light text-charcoal">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-body text-xl font-medium text-charcoal">
                {formatPrice(displayPrice, currency)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-charcoal-light line-through">
                  {formatPrice(hasDiscount, currency)}
                </span>
              )}
            </div>

            <p className="mt-6 text-sm leading-relaxed text-charcoal-light">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mt-8">
              <p className="text-xs font-medium uppercase tracking-widest text-charcoal mb-3">
                Color — {selectedColor || "Select"}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-xs uppercase tracking-wider border transition-colors ${
                      selectedColor === color
                        ? "border-charcoal bg-charcoal text-ivory"
                        : "border-ivory-dark text-charcoal-light hover:border-charcoal-light"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-medium uppercase tracking-widest text-charcoal">
                  Size — {selectedSize === "Custom" && customSize ? `Custom: ${customSize}` : selectedSize || "Select"}
                </p>
                <Link
                  href="/size-guide"
                  className="text-xs text-gold hover:text-gold-light transition-colors underline"
                >
                  Size Guide
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-10 w-10 flex items-center justify-center text-xs font-medium border transition-colors ${
                      selectedSize === size
                        ? "border-charcoal bg-charcoal text-ivory"
                        : "border-ivory-dark text-charcoal-light hover:border-charcoal-light"
                    }`}
                  >
                    {size}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedSize("Custom")}
                  className={`h-10 px-3 flex items-center justify-center text-xs font-medium border transition-colors ${
                    selectedSize === "Custom"
                      ? "border-charcoal bg-charcoal text-ivory"
                      : "border-ivory-dark text-charcoal-light hover:border-charcoal-light"
                  }`}
                >
                  Custom
                </button>
              </div>

              {selectedSize === "Custom" && (
                <div className="mt-4">
                  <input
                    type="text"
                    value={customSize}
                    onChange={(e) => setCustomSize(e.target.value)}
                    placeholder="e.g. BUST 36 / WAIST 28 / HIPS 38"
                    className="w-full border border-ivory-dark px-4 py-3 text-sm focus:outline-none focus:border-gold placeholder:text-charcoal-light/50"
                  />
                  <p className="text-[10px] text-charcoal-light mt-1.5">
                    Enter your measurements in inches — BUST / WAIST / HIPS
                  </p>
                </div>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 flex gap-4">
              <div className="flex items-center border border-ivory-dark">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-3 text-charcoal-light hover:text-charcoal"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-4 text-sm font-medium text-charcoal min-w-[40px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-3 text-charcoal-light hover:text-charcoal"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <Button
                onClick={handleAddToCart}
                disabled={(!selectedSize || !selectedColor) || (selectedSize === "Custom" && !customSize.trim())}
                className="flex-1"
              >
                {(!selectedSize || !selectedColor) || (selectedSize === "Custom" && !customSize.trim())
                  ? "Select Size & Color"
                  : "Add to Cart"}
              </Button>
            </div>

            <button className="mt-4 flex items-center gap-2 text-sm text-charcoal-light hover:text-charcoal transition-colors">
              <Heart className="h-4 w-4" />
              Add to Wishlist
            </button>

            {/* Trust Signals */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-ivory-dark pt-8">
              {[
                { icon: Truck, text: "Free Shipping over $300" },
                { icon: Shield, text: "Authenticity Certified" },
                { icon: RotateCcw, text: "14-Day Returns" },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <item.icon className="h-5 w-5 text-gold mx-auto mb-2" />
                  <p className="text-[11px] text-charcoal-light leading-tight">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Accordions */}
            <div className="mt-8 border-t border-ivory-dark">
              {accordions.map((accordion) => (
                <div key={accordion.id} className="border-b border-ivory-dark">
                  <button
                    onClick={() =>
                      setActiveAccordion(
                        activeAccordion === accordion.id ? null : accordion.id
                      )
                    }
                    className="flex w-full items-center justify-between py-4 text-sm font-medium text-charcoal"
                  >
                    {accordion.title}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        activeAccordion === accordion.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeAccordion === accordion.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="pb-4"
                    >
                      {accordion.content}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Reviews */}
        {productReviews.length > 0 && (
          <section className="mt-20 border-t border-ivory-dark pt-12">
            <h2 className="font-heading text-3xl font-light text-charcoal mb-8">
              Customer Reviews
            </h2>
            <div className="space-y-8">
              {productReviews.map((review) => (
                <div key={review.id} className="border-b border-ivory-dark pb-8">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < review.rating
                              ? "fill-gold text-gold"
                              : "text-ivory-dark"
                          }`}
                        />
                      ))}
                    </div>
                    {review.verified && (
                      <span className="text-[10px] uppercase tracking-wider text-sage-dark">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-charcoal-light mb-2">
                    {review.comment}
                  </p>
                  <p className="text-xs text-charcoal-light">
                    {review.author} · {review.date}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Products */}
        <section className="mt-20">
          <h2 className="font-heading text-3xl font-light text-charcoal mb-8 text-center">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products
              .filter((p) => p.id !== product.id && p.category === product.category)
              .slice(0, 4)
              .map((p) => (
                <div key={p.id}>
                   <Link href={`/product?slug=${p.slug}`} className="group block">
                    <div className="relative aspect-[3/4] bg-ivory-dark overflow-hidden">
                      <ImageWithFallback
                        src={p.images[0]}
                        alt={p.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-3">
                      <h3 className="font-heading text-base font-medium text-charcoal">
                        {p.name}
                      </h3>
                      <p className="text-sm text-charcoal-light mt-1">
                        {formatPrice(convertPrice(p.price, currency), currency)}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
