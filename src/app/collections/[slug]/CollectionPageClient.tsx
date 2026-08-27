"use client";

import { useState } from "react";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { motion } from "framer-motion";
import { useProducts, useCollections } from "@/lib/hooks";
import { Product } from "@/lib/data";
import ProductCard from "@/components/product/ProductCard";
import ProductModal from "@/components/product/ProductModal";

export default function CollectionPageClient({ slug }: { slug: string }) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const collections = useCollections();
  const products = useProducts();

  const collection = collections.find((c) => c.slug === slug);
  const collectionProducts = products.filter((p) => p.collection === slug);

  if (!collection) {
    return (
      <div className="py-20 text-center">
        <h1 className="font-heading text-3xl text-charcoal">
          Collection Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      {/* Collection Hero */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0 bg-ivory-dark">
          <ImageWithFallback
            src={collection.image}
            alt={collection.name}
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
              Collection
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light text-charcoal">
              {collection.name}
            </h1>
            <p className="mt-4 max-w-lg mx-auto text-sm text-charcoal-light">
              {collection.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Products */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <p className="text-sm text-charcoal-light text-center mb-8">
          {collectionProducts.length}{' '}
          {collectionProducts.length === 1 ? "piece" : "pieces"}
        </p>

        {collectionProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-charcoal-light">
              Collection coming soon. Check back for new arrivals.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {collectionProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Product Quick View Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
