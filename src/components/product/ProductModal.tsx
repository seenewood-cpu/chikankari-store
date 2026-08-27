"use client";

import { useState } from "react";
import Link from "next/link";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { convertGoogleDriveLink } from "@/lib/image-utils";
import { convertPrice, formatPrice } from "@/lib/currencies";
import { useCartStore } from "@/lib/store";
import { X, ChevronLeft, ChevronRight, Minus, Plus, Check } from "lucide-react";
import { Product } from "@/lib/data";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "");
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const currency = useCartStore((s) => s.currency);

  const images =
    product.images?.length > 0
      ? product.images.map(convertGoogleDriveLink)
      : [];

  const displayPrice = convertPrice(product.price, currency);
  const displayCompareAt = product.compareAtPrice
    ? convertPrice(product.compareAtPrice, currency)
    : null;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: images[0] || "/images/placeholder.svg",
      size: selectedSize,
      color: selectedColor,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 rounded-full p-2 shadow-md hover:bg-gray-100"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Images */}
          <div className="relative bg-ivory-dark">
            {images.length > 0 ? (
              <>
                <ImageWithFallback
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full aspect-[3/4] object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setSelectedImage(
                          (selectedImage - 1 + images.length) % images.length,
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow-md hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() =>
                        setSelectedImage((selectedImage + 1) % images.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow-md hover:bg-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                {images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(i)}
                        className={`w-2 h-2 rounded-full ${i === selectedImage ? "bg-charcoal" : "bg-charcoal/30"}`}
                      />
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="w-full aspect-[3/4] bg-gray-100 flex items-center justify-center text-charcoal-light">
                No image
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col">
            <p className="text-xs text-dusty-rose font-medium tracking-widest uppercase mb-2">
              {product.category} · {product.fabric}
            </p>
            <h2 className="font-display text-2xl md:text-3xl text-charcoal mb-2">
              {product.name}
            </h2>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl font-semibold text-charcoal">
                {formatPrice(displayPrice, currency)}
              </span>
              {displayCompareAt && (
                <span className="text-sm text-charcoal-light line-through">
                  {formatPrice(displayCompareAt, currency)}
                </span>
              )}
            </div>

            <p className="text-charcoal-light text-sm leading-relaxed mb-6">
              {product.description}
            </p>

            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-4">
                <p className="text-sm font-medium text-charcoal mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-sm border ${
                        selectedSize === size
                          ? "border-charcoal bg-charcoal text-ivory"
                          : "border-gray-300 hover:border-charcoal"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.colors && product.colors.length > 0 && (
              <div className="mb-4">
                <p className="text-sm font-medium text-charcoal mb-2">Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-sm border ${
                        selectedColor === color
                          ? "border-charcoal bg-charcoal text-ivory"
                          : "border-gray-300 hover:border-charcoal"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-4 mb-6">
              <p className="text-sm font-medium text-charcoal">Quantity</p>
              <div className="flex items-center border border-gray-300">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-gray-50"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 py-2 text-sm min-w-[40px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-gray-50"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className={`w-full py-3 text-sm font-medium tracking-wider uppercase transition-all ${
                addedToCart
                  ? "bg-sage text-white"
                  : "bg-charcoal text-ivory hover:bg-charcoal-light"
              }`}
            >
              {addedToCart ? (
                <span className="flex items-center justify-center gap-2">
                  <Check className="h-4 w-4" /> Added to Cart
                </span>
              ) : (
                "Add to Cart"
              )}
            </button>

            {product.embroideryStyle && (
              <p className="mt-4 text-xs text-charcoal-light">
                Embroidery: {product.embroideryStyle}
              </p>
            )}

            <Link
              href={`/product?slug=${product.slug}`}
              className="mt-6 block text-center text-sm font-medium text-gold hover:text-gold-light transition-colors underline underline-offset-4"
            >
              View Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
