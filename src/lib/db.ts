import { supabase } from "./supabase";
import type { Product, Review } from "./data";

// ── Products ──────────────────────────────────────────────

export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Error fetching products:", error.message);
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    price: row.price,
    compareAtPrice: row.compare_at_price ?? undefined,
    description: row.description ?? "",
    shortDescription: row.short_description ?? "",
    images: Array.isArray(row.images) ? row.images : [],
    category: row.category ?? "",
    fabric: row.fabric ?? "",
    embroideryStyle: row.embroidery_style ?? "",
    hoursOfHandwork: row.hours_of_handwork ?? 0,
    colors: Array.isArray(row.colors) ? row.colors : [],
    sizes: Array.isArray(row.sizes) ? row.sizes : [],
    inStock: row.in_stock ?? true,
    rating: row.rating ?? 0,
    reviewCount: row.review_count ?? 0,
    isNew: row.is_new ?? false,
    isBestseller: row.is_bestseller ?? false,
    collection: row.collection ?? undefined,
    seoKeywords: row.seo_keywords ?? "",
  }));
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !data) return null;

  return {
    id: data.id,
    slug: data.slug,
    name: data.name,
    price: data.price,
    compareAtPrice: data.compare_at_price ?? undefined,
    description: data.description ?? "",
    shortDescription: data.short_description ?? "",
    images: Array.isArray(data.images) ? data.images : [],
    category: data.category ?? "",
    fabric: data.fabric ?? "",
    embroideryStyle: data.embroidery_style ?? "",
    hoursOfHandwork: data.hours_of_handwork ?? 0,
    colors: Array.isArray(data.colors) ? data.colors : [],
    sizes: Array.isArray(data.sizes) ? data.sizes : [],
    inStock: data.in_stock ?? true,
    rating: data.rating ?? 0,
    reviewCount: data.review_count ?? 0,
    isNew: data.is_new ?? false,
    isBestseller: data.is_bestseller ?? false,
    collection: data.collection ?? undefined,
    seoKeywords: data.seo_keywords ?? "",
  };
}

export async function createProduct(product: Product): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .insert({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      compare_at_price: product.compareAtPrice ?? null,
      description: product.description,
      short_description: product.shortDescription,
      images: product.images,
      category: product.category,
      fabric: product.fabric,
      embroidery_style: product.embroideryStyle,
      hours_of_handwork: product.hoursOfHandwork,
      colors: product.colors,
      sizes: product.sizes,
      in_stock: product.inStock,
      rating: product.rating,
      review_count: product.reviewCount,
      is_new: product.isNew ?? false,
      is_bestseller: product.isBestseller ?? false,
      collection: product.collection ?? null,
      seo_keywords: product.seoKeywords ?? "",
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating product:", error.message);
    return null;
  }

  return {
    id: data.id,
    slug: data.slug,
    name: data.name,
    price: data.price,
    compareAtPrice: data.compare_at_price ?? undefined,
    description: data.description ?? "",
    shortDescription: data.short_description ?? "",
    images: Array.isArray(data.images) ? data.images : [],
    category: data.category ?? "",
    fabric: data.fabric ?? "",
    embroideryStyle: data.embroidery_style ?? "",
    hoursOfHandwork: data.hours_of_handwork ?? 0,
    colors: Array.isArray(data.colors) ? data.colors : [],
    sizes: Array.isArray(data.sizes) ? data.sizes : [],
    inStock: data.in_stock ?? true,
    rating: data.rating ?? 0,
    reviewCount: data.review_count ?? 0,
    isNew: data.is_new ?? false,
    isBestseller: data.is_bestseller ?? false,
    collection: data.collection ?? undefined,
    seoKeywords: data.seo_keywords ?? "",
  };
}

export async function updateProduct(
  slug: string,
  updates: Partial<Product>
): Promise<boolean> {
  const dbUpdates: Record<string, unknown> = {};

  if (updates.name !== undefined) dbUpdates.name = updates.name;
  if (updates.slug !== undefined) dbUpdates.slug = updates.slug;
  if (updates.price !== undefined) dbUpdates.price = updates.price;
  if (updates.compareAtPrice !== undefined)
    dbUpdates.compare_at_price = updates.compareAtPrice;
  if (updates.description !== undefined)
    dbUpdates.description = updates.description;
  if (updates.shortDescription !== undefined)
    dbUpdates.short_description = updates.shortDescription;
  if (updates.images !== undefined) dbUpdates.images = updates.images;
  if (updates.category !== undefined) dbUpdates.category = updates.category;
  if (updates.fabric !== undefined) dbUpdates.fabric = updates.fabric;
  if (updates.embroideryStyle !== undefined)
    dbUpdates.embroidery_style = updates.embroideryStyle;
  if (updates.hoursOfHandwork !== undefined)
    dbUpdates.hours_of_handwork = updates.hoursOfHandwork;
  if (updates.colors !== undefined) dbUpdates.colors = updates.colors;
  if (updates.sizes !== undefined) dbUpdates.sizes = updates.sizes;
  if (updates.inStock !== undefined) dbUpdates.in_stock = updates.inStock;
  if (updates.rating !== undefined) dbUpdates.rating = updates.rating;
  if (updates.reviewCount !== undefined)
    dbUpdates.review_count = updates.reviewCount;
  if (updates.isNew !== undefined) dbUpdates.is_new = updates.isNew;
  if (updates.isBestseller !== undefined)
    dbUpdates.is_bestseller = updates.isBestseller;
  if (updates.collection !== undefined)
    dbUpdates.collection = updates.collection;
  if (updates.seoKeywords !== undefined)
    dbUpdates.seo_keywords = updates.seoKeywords;

  dbUpdates.updated_at = new Date().toISOString();

  const { error } = await supabase
    .from("products")
    .update(dbUpdates)
    .eq("slug", slug);

  if (error) {
    console.error("Error updating product:", error.message);
    return false;
  }

  return true;
}

export async function deleteProduct(slug: string): Promise<boolean> {
  const { error } = await supabase.from("products").delete().eq("slug", slug);

  if (error) {
    console.error("Error deleting product:", error.message);
    return false;
  }

  return true;
}

// ── Collections ───────────────────────────────────────────

export interface CollectionRow {
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export async function fetchCollections(): Promise<CollectionRow[]> {
  const { data, error } = await supabase
    .from("collections")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Error fetching collections:", error.message);
    return [];
  }

  return data.map((row) => ({
    slug: row.slug,
    name: row.name,
    description: row.description ?? "",
    image: row.image ?? "",
    productCount: row.product_count ?? 0,
  }));
}

export async function updateCollection(
  slug: string,
  updates: Partial<CollectionRow>
): Promise<boolean> {
  const dbUpdates: Record<string, unknown> = {};
  if (updates.name !== undefined) dbUpdates.name = updates.name;
  if (updates.description !== undefined)
    dbUpdates.description = updates.description;
  if (updates.image !== undefined) dbUpdates.image = updates.image;
  if (updates.productCount !== undefined)
    dbUpdates.product_count = updates.productCount;

  const { error } = await supabase
    .from("collections")
    .update(dbUpdates)
    .eq("slug", slug);

  if (error) {
    console.error("Error updating collection:", error.message);
    return false;
  }
  return true;
}

// ── Orders ────────────────────────────────────────────────

export interface OrderRow {
  id: string;
  orderId: string;
  customer: string;
  email: string;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  date: string;
  items: number;
}

export async function fetchOrders(): Promise<OrderRow[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching orders:", error.message);
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    orderId: row.order_id,
    customer: row.customer,
    email: row.email,
    total: row.total,
    status: row.status,
    date: row.date ?? "",
    items: row.items ?? 1,
  }));
}

export async function updateOrderStatus(
  orderId: string,
  status: "pending" | "processing" | "shipped" | "delivered"
): Promise<boolean> {
  const { error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", orderId);

  if (error) {
    console.error("Error updating order:", error.message);
    return false;
  }
  return true;
}

// ── Reviews ───────────────────────────────────────────────

export async function fetchReviews(productId?: string): Promise<Review[]> {
  let query = supabase.from("reviews").select("*").order("date", { ascending: false });

  if (productId) {
    query = query.eq("product_id", productId);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching reviews:", error.message);
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    productId: row.product_id,
    author: row.author,
    rating: row.rating,
    comment: row.comment ?? "",
    date: row.date ?? "",
    verified: row.verified ?? false,
    imageUrl: row.image_url ?? undefined,
  }));
}

export async function createReview(review: {
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}): Promise<boolean> {
  const { error } = await supabase.from("reviews").insert({
    product_id: review.productId,
    author: review.author,
    rating: review.rating,
    comment: review.comment,
    date: review.date,
    verified: review.verified,
  });

  if (error) {
    console.error("Error creating review:", error.message);
    return false;
  }
  return true;
}

// ── Site Images ───────────────────────────────────────────

export interface SiteImageRow {
  category: string;
  key: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export async function fetchSiteImages(): Promise<SiteImageRow[]> {
  const { data, error } = await supabase.from("site_images").select("*");

  if (error) {
    console.error("Error fetching site images:", error.message);
    return [];
  }

  return data.map((row) => ({
    category: row.category,
    key: row.key,
    src: row.src,
    alt: row.alt ?? "",
    width: row.width ?? undefined,
    height: row.height ?? undefined,
  }));
}

export async function upsertSiteImage(
  category: string,
  key: string,
  src: string,
  alt?: string
): Promise<boolean> {
  const { error } = await supabase.from("site_images").upsert(
    {
      category,
      key,
      src,
      alt: alt ?? "",
    },
    { onConflict: "category,key" }
  );

  if (error) {
    console.error("Error upserting site image:", error.message);
    return false;
  }
  return true;
}

// ── Settings ──────────────────────────────────────────────

export async function fetchSettings(): Promise<Record<string, unknown>> {
  const { data, error } = await supabase.from("settings").select("key, value");

  if (error) {
    console.error("Error fetching settings:", error.message);
    return {};
  }

  const result: Record<string, unknown> = {};
  for (const row of data) {
    result[row.key] = row.value;
  }
  return result;
}

export async function updateSetting(
  key: string,
  value: unknown
): Promise<boolean> {
  const { error } = await supabase.from("settings").upsert(
    { key, value, updated_at: new Date().toISOString() },
    { onConflict: "key" }
  );

  if (error) {
    console.error("Error updating setting:", error.message);
    return false;
  }
  return true;
}
