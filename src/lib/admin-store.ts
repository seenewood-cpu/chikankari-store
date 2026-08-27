"use client";

import { create } from "zustand";
import { products as defaultProducts, collections as defaultCollections } from "@/lib/data";
import type { Product } from "@/lib/data";
import {
  fetchProducts,
  createProduct as dbCreateProduct,
  updateProduct as dbUpdateProduct,
  deleteProduct as dbDeleteProduct,
  createReview as dbCreateReview,
  fetchCollections,
  updateCollection as dbUpdateCollection,
  fetchOrders,
  updateOrderStatus as dbUpdateOrderStatus,
  fetchSiteImages,
  upsertSiteImage as dbUpsertSiteImage,
  type OrderRow,
  type CollectionRow,
  type SiteImageRow,
} from "./db";
import { generateReviews } from "./generate-reviews";

interface AdminStore {
  products: Product[];
  collections: CollectionRow[];
  siteImages: SiteImageRow[];
  orders: OrderRow[];
  isLoading: boolean;
  lastFetched: number;

  loadAll: () => Promise<void>;
  addProduct: (product: Product) => Promise<boolean>;
  updateProduct: (slug: string, updates: Partial<Product>) => Promise<boolean>;
  deleteProduct: (slug: string) => Promise<boolean>;
  updateCollection: (slug: string, updates: Partial<CollectionRow>) => Promise<boolean>;
  updateOrderStatus: (id: string, status: OrderRow["status"]) => Promise<boolean>;
  updateSiteImage: (category: string, key: string, src: string, alt?: string) => Promise<boolean>;
}

export const useAdminStore = create<AdminStore>()((set, get) => ({
  products: [...defaultProducts],
  collections: defaultCollections.map((c) => ({
    slug: c.slug,
    name: c.name,
    description: c.description,
    image: c.image,
    productCount: c.productCount,
  })),
  siteImages: [],
  orders: [],
  isLoading: false,
  lastFetched: 0,

  loadAll: async () => {
    // Debounce: don't fetch again within 2 seconds of last fetch
    if (Date.now() - get().lastFetched < 2000) return;

    set({ isLoading: true });

    const [products, collections, orders, siteImages] = await Promise.all([
      fetchProducts(),
      fetchCollections(),
      fetchOrders(),
      fetchSiteImages(),
    ]);

    set({
      products,
      collections: collections.length > 0 ? collections : defaultCollections.map((c) => ({
        slug: c.slug,
        name: c.name,
        description: c.description,
        image: c.image,
        productCount: c.productCount,
      })),
      orders,
      siteImages,
      isLoading: false,
      lastFetched: Date.now(),
    });
  },

  addProduct: async (product: Product) => {
    const result = await dbCreateProduct(product);
    if (result) {
      // Auto-generate random reviews
      const reviews = generateReviews(product.id);
      for (const review of reviews) {
        await dbCreateReview({ ...review, productId: product.id });
      }

      // Calculate average rating and total review count
      const avgRating =
        reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      const totalReviews = reviews.length;

      // Update product with generated rating and review count
      await dbUpdateProduct(product.slug, {
        rating: Math.round(avgRating * 10) / 10,
        reviewCount: totalReviews,
      });

      set((state) => ({
        products: [
          ...state.products,
          {
            ...product,
            rating: Math.round(avgRating * 10) / 10,
            reviewCount: totalReviews,
          },
        ],
      }));
      return true;
    }
    return false;
  },

  updateProduct: async (slug, updates) => {
    const ok = await dbUpdateProduct(slug, updates);
    if (ok) {
      set((state) => ({
        products: state.products.map((p) =>
          p.slug === slug ? { ...p, ...updates } : p
        ),
      }));
      return true;
    }
    return false;
  },

  deleteProduct: async (slug) => {
    const ok = await dbDeleteProduct(slug);
    if (ok) {
      set((state) => ({
        products: state.products.filter((p) => p.slug !== slug),
      }));
      return true;
    }
    return false;
  },

  updateCollection: async (slug, updates) => {
    const ok = await dbUpdateCollection(slug, updates);
    if (ok) {
      set((state) => ({
        collections: state.collections.map((c) =>
          c.slug === slug ? { ...c, ...updates } : c
        ),
      }));
      return true;
    }
    return false;
  },

  updateOrderStatus: async (id, status) => {
    const ok = await dbUpdateOrderStatus(id, status);
    if (ok) {
      set((state) => ({
        orders: state.orders.map((o) =>
          o.id === id ? { ...o, status } : o
        ),
      }));
      return true;
    }
    return false;
  },

  updateSiteImage: async (category, key, src, alt) => {
    const ok = await dbUpsertSiteImage(category, key, src, alt);
    if (ok) {
      set((state) => {
        const exists = state.siteImages.find(
          (img) => img.category === category && img.key === key
        );
        if (exists) {
          return {
            siteImages: state.siteImages.map((img) =>
              img.category === category && img.key === key
                ? { ...img, src, alt: alt ?? img.alt }
                : img
            ),
          };
        }
        return {
          siteImages: [...state.siteImages, { category, key, src, alt: alt ?? "" }],
        };
      });
      return true;
    }
    return false;
  },
}));
