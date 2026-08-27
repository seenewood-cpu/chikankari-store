"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { categories, fabrics, embroideryStyles, Product } from "@/lib/data";
import { useProducts } from "@/lib/hooks";
import ProductCard from "@/components/product/ProductCard";
import ProductModal from "@/components/product/ProductModal";
import Button from "@/components/ui/Button";

const priceRanges = [
  { label: "Under $200", min: 0, max: 200 },
  { label: "$200 – $400", min: 200, max: 400 },
  { label: "$400 – $600", min: 400, max: 600 },
  { label: "Over $600", min: 600, max: Infinity },
] as const;

export default function ShopPage() {
  return (
    <Suspense>
      <ShopContent />
    </Suspense>
  );
}

function ShopContent() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get("category")
  );
  const [selectedFabric, setSelectedFabric] = useState<string | null>(null);
  const [selectedEmbroidery, setSelectedEmbroidery] = useState<string | null>(
    null
  );
  const [selectedPriceRange, setSelectedPriceRange] = useState<{
    label: string;
    min: number;
    max: number;
  } | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const products = useProducts();

  const filteredProducts = products.filter((product) => {
    if (selectedCategory && product.category !== selectedCategory) return false;
    if (selectedFabric && product.fabric !== selectedFabric) return false;
    if (
      selectedEmbroidery &&
      product.embroideryStyle !== selectedEmbroidery
    )
      return false;
    if (
      selectedPriceRange &&
      (product.price < selectedPriceRange.min ||
        product.price >= selectedPriceRange.max)
    )
      return false;
    return true;
  });

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedFabric(null);
    setSelectedEmbroidery(null);
    setSelectedPriceRange(null);
  };

  const hasActiveFilters =
    selectedCategory || selectedFabric || selectedEmbroidery || selectedPriceRange;

  const filterContent = (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-widest text-charcoal mb-4">
          Dress Type
        </h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() =>
                setSelectedCategory(selectedCategory === cat ? null : cat)
              }
              className={`block w-full text-left text-sm transition-colors ${
                selectedCategory === cat
                  ? "text-charcoal font-medium"
                  : "text-charcoal-light hover:text-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Fabric */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-widest text-charcoal mb-4">
          Fabric
        </h3>
        <div className="space-y-2">
          {fabrics.map((fabric) => (
            <button
              key={fabric}
              onClick={() =>
                setSelectedFabric(selectedFabric === fabric ? null : fabric)
              }
              className={`block w-full text-left text-sm transition-colors ${
                selectedFabric === fabric
                  ? "text-charcoal font-medium"
                  : "text-charcoal-light hover:text-charcoal"
              }`}
            >
              {fabric}
            </button>
          ))}
        </div>
      </div>

      {/* Embroidery Style */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-widest text-charcoal mb-4">
          Embroidery Style
        </h3>
        <div className="space-y-2">
          {embroideryStyles.map((style) => (
            <button
              key={style}
              onClick={() =>
                setSelectedEmbroidery(
                  selectedEmbroidery === style ? null : style
                )
              }
              className={`block w-full text-left text-sm transition-colors ${
                selectedEmbroidery === style
                  ? "text-charcoal font-medium"
                  : "text-charcoal-light hover:text-charcoal"
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-widest text-charcoal mb-4">
          Price
        </h3>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <button
              key={range.label}
              onClick={() =>
                setSelectedPriceRange(
                  selectedPriceRange?.label === range.label ? null : range
                )
              }
              className={`block w-full text-left text-sm transition-colors ${
                selectedPriceRange?.label === range.label
                  ? "text-charcoal font-medium"
                  : "text-charcoal-light hover:text-charcoal"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="text-xs font-medium uppercase tracking-wider text-gold hover:text-gold-light transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-heading text-4xl sm:text-5xl font-light text-charcoal">
            Shop All
          </h1>
          <p className="mt-4 text-sm text-charcoal-light">
            {filteredProducts.length} handcrafted{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'} available
          </p>
        </motion.div>

        <div className="flex gap-12">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 shrink-0">
            {filterContent}
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Mobile filter toggle */}
            <div className="lg:hidden flex items-center justify-between mb-6">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="flex items-center gap-2 text-sm text-charcoal"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {hasActiveFilters && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-medium text-charcoal">
                    !
                  </span>
                )}
              </button>
              <p className="text-sm text-charcoal-light">
                {filteredProducts.length} results
              </p>
            </div>

            {/* Active filter pills */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1 bg-ivory-dark px-3 py-1 text-xs text-charcoal">
                    {selectedCategory}
                    <button onClick={() => setSelectedCategory(null)}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedFabric && (
                  <span className="inline-flex items-center gap-1 bg-ivory-dark px-3 py-1 text-xs text-charcoal">
                    {selectedFabric}
                    <button onClick={() => setSelectedFabric(null)}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedEmbroidery && (
                  <span className="inline-flex items-center gap-1 bg-ivory-dark px-3 py-1 text-xs text-charcoal">
                    {selectedEmbroidery}
                    <button onClick={() => setSelectedEmbroidery(null)}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedPriceRange && (
                  <span className="inline-flex items-center gap-1 bg-ivory-dark px-3 py-1 text-xs text-charcoal">
                    {selectedPriceRange.label}
                    <button onClick={() => setSelectedPriceRange(null)}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-lg text-charcoal-light mb-4">
                  No products match your filters
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onClick={() => setSelectedProduct(product)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/50 z-50 lg:hidden"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween" }}
              className="fixed inset-y-0 left-0 z-50 w-80 bg-ivory p-6 overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-heading text-xl text-charcoal">Filters</h2>
                <button onClick={() => setMobileFiltersOpen(false)}>
                  <X className="h-5 w-5 text-charcoal" />
                </button>
              </div>
              {filterContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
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
