"use client";

import { useEffect, useState } from "react";
import { useAdminStore } from "@/lib/admin-store";
import { convertGoogleDriveLink } from "@/lib/image-utils";
import type { Product } from "@/lib/data";

export function fixProductImages(products: Product[]): Product[] {
  return products.map((p) => ({
    ...p,
    images: p.images.map(convertGoogleDriveLink),
  }));
}

export function useProducts(): Product[] {
  const products = useAdminStore((s) => s.products);
  const loadAll = useAdminStore((s) => s.loadAll);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return fixProductImages(products);
}

export function useCollections() {
  const collections = useAdminStore((s) => s.collections);
  const loadAll = useAdminStore((s) => s.loadAll);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return collections;
}

export function useProduct(slug: string) {
  const products = useProducts();
  return products.find((p) => p.slug === slug);
}

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  const lastFetched = useAdminStore((s) => s.lastFetched);
  const loadAll = useAdminStore((s) => s.loadAll);

  useEffect(() => {
    loadAll().then(() => setHydrated(true));
  }, [loadAll]);

  return lastFetched > 0 || hydrated;
}
