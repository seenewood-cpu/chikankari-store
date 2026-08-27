"use client";

import ImageWithFallback from "@/components/ui/ImageWithFallback";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { convertPrice, formatPrice } from "@/lib/currencies";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const currency = useCartStore((s) => s.currency);
  const displayPrice = convertPrice(product.price, currency);
  const hasDiscount = product.compareAtPrice
    ? convertPrice(product.compareAtPrice, currency)
    : null;

  const cardContent = (
    <>
      <div className="relative aspect-[3/4] overflow-hidden bg-ivory-dark">
        <ImageWithFallback
          src={product.images[0]}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.isNew && (
          <span className="absolute left-4 top-4 bg-gold px-3 py-1 text-xs font-medium uppercase tracking-wider text-charcoal">
            New
          </span>
        )}
        <button
          className="absolute right-4 top-4 rounded-full bg-white/80 p-2 opacity-0 transition-opacity group-hover:opacity-100"
          aria-label="Add to wishlist"
          onClick={(e) => e.stopPropagation()}
        >
          <Heart className="h-4 w-4 text-charcoal" />
        </button>
      </div>

      <div className="mt-4 space-y-1">
        <Link href={`/product?slug=${product.slug}`} onClick={(e) => e.stopPropagation()}>
          <h3 className="font-heading text-lg font-medium text-charcoal transition-colors group-hover:text-sage-dark">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-charcoal-light">{product.category} · {product.fabric} · {product.embroideryStyle}</p>
        <div className="flex items-center gap-2 pt-1">
          <span className="font-body text-sm font-medium text-charcoal">
            {formatPrice(displayPrice, currency)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-charcoal-light line-through">
              {formatPrice(hasDiscount, currency)}
            </span>
          )}
        </div>
      </div>
    </>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative cursor-pointer"
      onClick={onClick}
    >
      {onClick ? (
        cardContent
      ) : (
        <Link href={`/product?slug=${product.slug}`}>
          {cardContent}
        </Link>
      )}
    </motion.article>
  );
}
