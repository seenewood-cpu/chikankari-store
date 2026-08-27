"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductPageClient from "./ProductPageClient";

function ProductPageInner() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");

  if (!slug) {
    return (
      <div className="py-20 text-center">
        <h1 className="font-heading text-3xl text-charcoal">No Product Selected</h1>
        <p className="mt-4 text-charcoal-light">
          Please select a product from the shop.
        </p>
      </div>
    );
  }

  return <ProductPageClient slug={slug} />;
}

export default function ProductPage() {
  return (
    <Suspense>
      <ProductPageInner />
    </Suspense>
  );
}
