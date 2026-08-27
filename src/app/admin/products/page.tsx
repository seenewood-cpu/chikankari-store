"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { useAdminStore } from "@/lib/admin-store";
import { convertPrice, formatPrice } from "@/lib/currencies";
import { useCartStore } from "@/lib/store";
import { convertGoogleDriveLink } from "@/lib/image-utils";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function ProductsPage() {
  const products = useAdminStore((s) => s.products);
  const deleteProduct = useAdminStore((s) => s.deleteProduct);
  const isLoading = useAdminStore((s) => s.isLoading);
  const loadAll = useAdminStore((s) => s.loadAll);
  const currency = useCartStore((s) => s.currency);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-charcoal-light">Loading products...</p>
      </div>
    );
  }

  const handleDelete = async (slug: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(slug);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-charcoal">Products</h1>
          <p className="text-sm text-charcoal-light mt-1">
            Manage your product catalog
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/shop"
            target="_blank"
            className="flex items-center gap-2 border border-gray-300 px-4 py-2 text-sm text-charcoal hover:bg-gray-50 transition-colors"
          >
            View Store ↗
          </Link>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 bg-charcoal text-ivory px-4 py-2 text-sm hover:bg-charcoal-light transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Images
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-charcoal-light uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((product) => (
              <tr key={product.slug} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-charcoal">
                    {product.name}
                  </p>
                  <p className="text-xs text-charcoal-light">{product.fabric}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-1">
                    {product.images.slice(0, 4).map((img, i) => (
                      <div
                        key={i}
                        className="relative h-12 w-10 bg-ivory-dark overflow-hidden shrink-0"
                      >
                        <ImageWithFallback
                          src={img}
                          alt={`${product.name} ${i + 1}`}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      </div>
                    ))}
                    {product.images.length > 4 && (
                      <div className="h-12 w-10 bg-gray-100 flex items-center justify-center text-[10px] text-charcoal-light shrink-0">
                        +{product.images.length - 4}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-charcoal-light">
                    {product.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-charcoal">
                    {formatPrice(convertPrice(product.price, currency), currency)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      product.inStock
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => setEditingSlug(product.slug)}
                      className="p-1.5 text-charcoal-light hover:bg-gray-100 rounded"
                      title="Edit product"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.slug)}
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded"
                      title="Delete product"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      {showAddForm && (
        <AddProductModal onClose={() => setShowAddForm(false)} />
      )}

      {/* Edit Product Modal */}
      {editingSlug && (
        <EditProductModal
          slug={editingSlug}
          onClose={() => setEditingSlug(null)}
        />
      )}
    </div>
  );
}

function ImageManager({
  images,
  onChange,
}: {
  images: string[];
  onChange: (images: string[]) => void;
}) {
  const [previewIndex, setPreviewIndex] = useState(0);

  const addImage = () => onChange([...images, ""]);
  const removeImage = (index: number) => {
    const next = images.filter((_, i) => i !== index);
    onChange(next);
    if (previewIndex >= next.length) {
      setPreviewIndex(Math.max(0, next.length - 1));
    }
  };
  const updateImage = (index: number, value: string) => {
    const next = [...images];
    next[index] = value;
    onChange(next);
  };
  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    const next = [...images];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
    setPreviewIndex(to);
  };

  const currentSrc = images[previewIndex]
    ? convertGoogleDriveLink(images[previewIndex])
    : "";

  return (
    <div>
      <label className="text-xs font-medium text-charcoal block mb-2">
        Product Images
      </label>

      {/* Preview */}
      {currentSrc && (
        <div className="relative mb-3 bg-ivory-dark overflow-hidden aspect-[3/4] max-w-xs">
          <ImageWithFallback
            src={currentSrc}
            alt={`Preview ${previewIndex + 1}`}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {images.length > 1 && (
            <>
              <button
                onClick={() =>
                  setPreviewIndex(
                    (previewIndex - 1 + images.length) % images.length
                  )
                }
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-1.5 shadow hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() =>
                  setPreviewIndex((previewIndex + 1) % images.length)
                }
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-1.5 shadow hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 text-white text-[10px] px-2 py-0.5 rounded">
                {previewIndex + 1} / {images.length}
              </div>
            </>
          )}
        </div>
      )}

      {/* Thumbnail strip */}
      <div className="flex gap-2 mb-3 flex-wrap">
        {images.map((img, i) => {
          const thumbSrc = img ? convertGoogleDriveLink(img) : "";
          return (
            <div
              key={i}
              className={`relative h-16 w-14 bg-ivory-dark overflow-hidden cursor-pointer border-2 ${
                i === previewIndex ? "border-gold" : "border-transparent"
              }`}
              onClick={() => setPreviewIndex(i)}
            >
              {thumbSrc ? (
                <ImageWithFallback
                  src={thumbSrc}
                  alt={`Thumb ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-[10px] text-charcoal-light">
                  Empty
                </div>
              )}
              {images.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(i);
                  }}
                  className="absolute top-0.5 right-0.5 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px] leading-none"
                >
                  ×
                </button>
              )}
            </div>
          );
        })}
        <button
          onClick={addImage}
          className="h-16 w-14 border-2 border-dashed border-gray-300 flex items-center justify-center hover:border-gold transition-colors"
        >
          <Plus className="h-4 w-4 text-charcoal-light" />
        </button>
      </div>

      {/* URL inputs */}
      <div className="space-y-2">
        {images.map((url, index) => (
          <div key={index} className="flex gap-2 items-center">
            <span className="text-[10px] text-charcoal-light w-4 text-center shrink-0">
              {index + 1}
            </span>
            <input
              value={url}
              onChange={(e) => updateImage(index, e.target.value)}
              className="flex-1 border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:border-gold font-mono text-xs"
              placeholder="Google Drive link or image URL"
            />
            {index > 0 && (
              <button
                onClick={() => moveImage(index, index - 1)}
                className="p-1 text-charcoal-light hover:text-charcoal"
                title="Move left"
              >
                <ChevronLeft className="h-3 w-3" />
              </button>
            )}
            {index < images.length - 1 && (
              <button
                onClick={() => moveImage(index, index + 1)}
                className="p-1 text-charcoal-light hover:text-charcoal"
                title="Move right"
              >
                <ChevronRight className="h-3 w-3" />
              </button>
            )}
            {images.length > 1 && (
              <button
                onClick={() => removeImage(index)}
                className="p-1 text-red-400 hover:text-red-600"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        ))}
      </div>
      <button
        onClick={addImage}
        className="mt-2 flex items-center gap-1 text-xs text-gold hover:text-gold-light"
      >
        <Plus className="h-3 w-3" />
        Add another image
      </button>
      <p className="text-[11px] text-charcoal-light mt-1">
        Paste Google Drive share links or direct image URLs. First image = main photo.
      </p>
    </div>
  );
}

function EditProductModal({
  slug,
  onClose,
}: {
  slug: string;
  onClose: () => void;
}) {
  const products = useAdminStore((s) => s.products);
  const updateProduct = useAdminStore((s) => s.updateProduct);
  const product = products.find((p) => p.slug === slug);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: product?.name || "",
    slug: product?.slug || "",
    description: product?.description || "",
    shortDescription: product?.shortDescription || "",
    price: product?.price || 0,
    compareAtPrice: product?.compareAtPrice || 0,
    category: product?.category || "Maxi Dress",
    fabric: product?.fabric || "Georgette",
    embroideryStyle: product?.embroideryStyle || "",
    hoursOfHandwork: product?.hoursOfHandwork || 0,
    colors: product?.colors?.join(", ") || "",
    sizes: product?.sizes?.join(", ") || "",
    inStock: product?.inStock ?? true,
    isNew: product?.isNew ?? false,
    isBestseller: product?.isBestseller ?? false,
    collection: product?.collection || "",
    seoKeywords: product?.seoKeywords || "",
  });
  const [images, setImages] = useState<string[]>(product?.images || []);

  if (!product) {
    onClose();
    return null;
  }

  const handleSave = async () => {
    setSaving(true);
    const processedImages = images
      .map((url) => convertGoogleDriveLink(url))
      .filter((url) => url.trim() !== "");

    await updateProduct(slug, {
      name: form.name,
      slug: form.slug,
      description: form.description,
      shortDescription: form.shortDescription,
      price: form.price,
      compareAtPrice: form.compareAtPrice || undefined,
      category: form.category,
      fabric: form.fabric,
      embroideryStyle: form.embroideryStyle,
      hoursOfHandwork: form.hoursOfHandwork,
      colors: form.colors.split(",").map((c) => c.trim()).filter(Boolean),
      sizes: form.sizes.split(",").map((s) => s.trim()).filter(Boolean),
      inStock: form.inStock,
      isNew: form.isNew,
      isBestseller: form.isBestseller,
      collection: form.collection || undefined,
      seoKeywords: form.seoKeywords,
      images: processedImages.length > 0 ? processedImages : product.images,
    });
    setSaving(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h2 className="font-heading text-lg text-charcoal">
            Edit — {product.name}
          </h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 space-y-5">
          {/* Images */}
          <ImageManager images={images} onChange={setImages} />

          <hr className="border-gray-100" />

          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Slug</label>
              <input
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-charcoal block mb-1">Short Description</label>
            <input
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-charcoal block mb-1">Full Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold resize-none"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-charcoal block mb-1">SEO Keywords</label>
            <textarea
              rows={2}
              value={form.seoKeywords}
              onChange={(e) => setForm({ ...form, seoKeywords: e.target.value })}
              placeholder="chikankari dress, lucknowi embroidery, hand-embroidered maxi dress, indian ethnic wear..."
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold resize-none"
            />
            <p className="text-[10px] text-charcoal-light mt-1">Comma-separated. Target your primary country market keywords for SEO.</p>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Price (USD)</label>
              <input
                type="number"
                value={form.price || ""}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Compare At Price</label>
              <input
                type="number"
                value={form.compareAtPrice || ""}
                onChange={(e) => setForm({ ...form, compareAtPrice: Number(e.target.value) })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                placeholder="Optional"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Hours of Handwork</label>
              <input
                type="number"
                value={form.hoursOfHandwork || ""}
                onChange={(e) => setForm({ ...form, hoursOfHandwork: Number(e.target.value) })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          {/* Category / Fabric */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              >
                <option>Maxi Dress</option>
                <option>A-Line Dress</option>
                <option>Kaftan</option>
                <option>Tunic</option>
                <option>Kurti</option>
                <option>Sharara Set</option>
                <option>Gown</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Fabric</label>
              <select
                value={form.fabric}
                onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              >
                <option>Georgette</option>
                <option>Cotton</option>
                <option>Chiffon</option>
                <option>Mulmul</option>
                <option>Crepe</option>
                <option>Silk Blend</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Embroidery Style</label>
              <input
                value={form.embroideryStyle}
                onChange={(e) => setForm({ ...form, embroideryStyle: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          {/* Colors / Sizes */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Colors (comma separated)</label>
              <input
                value={form.colors}
                onChange={(e) => setForm({ ...form, colors: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Sizes (comma separated)</label>
              <input
                value={form.sizes}
                onChange={(e) => setForm({ ...form, sizes: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.inStock}
                onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
                className="rounded border-gray-300"
              />
              In Stock
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isNew}
                onChange={(e) => setForm({ ...form, isNew: e.target.checked })}
                className="rounded border-gray-300"
              />
              New Arrival
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isBestseller}
                onChange={(e) => setForm({ ...form, isBestseller: e.target.checked })}
                className="rounded border-gray-300"
              />
              Bestseller
            </label>
          </div>

          <div>
            <label className="text-xs font-medium text-charcoal block mb-1">Collection</label>
            <select
              value={form.collection}
              onChange={(e) => setForm({ ...form, collection: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
            >
              <option value="">None</option>
              <option value="bridal-chikankari">Bridal Chikankari</option>
              <option value="everyday-elegance">Everyday Elegance</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 sticky bottom-0 bg-white">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-charcoal-light hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-charcoal text-ivory hover:bg-charcoal-light disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

function AddProductModal({ onClose }: { onClose: () => void }) {
  const addProduct = useAdminStore((s) => s.addProduct);
  const [saving, setSaving] = useState(false);
  const [images, setImages] = useState<string[]>([""]);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    shortDescription: "",
    price: 0,
    compareAtPrice: 0,
    category: "Maxi Dress",
    fabric: "Georgette",
    embroideryStyle: "Jaali",
    hoursOfHandwork: 30,
    colors: "Ivory, White",
    sizes: "XS, S, M, L, XL",
    inStock: true,
    collection: "",
    seoKeywords: "",
  });

  const handleSubmit = async () => {
    if (!form.name || !form.slug || !form.price) return;
    setSaving(true);
    const processedImages = images
      .filter((url) => url.trim() !== "")
      .map((url) => convertGoogleDriveLink(url));
    await addProduct({
      id: crypto.randomUUID(),
      slug: form.slug,
      name: form.name,
      price: form.price,
      compareAtPrice: form.compareAtPrice || undefined,
      description: form.description || form.shortDescription,
      shortDescription: form.shortDescription || form.description,
      images: processedImages.length > 0 ? processedImages : ["/images/placeholder.svg"],
      category: form.category,
      fabric: form.fabric,
      embroideryStyle: form.embroideryStyle,
      hoursOfHandwork: form.hoursOfHandwork,
      colors: form.colors.split(",").map((c) => c.trim()),
      sizes: form.sizes.split(",").map((s) => s.trim()),
      inStock: form.inStock,
      rating: 0,
      reviewCount: 0,
      isNew: true,
      collection: form.collection || undefined,
      seoKeywords: form.seoKeywords,
    });
    setSaving(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h2 className="font-heading text-lg text-charcoal">Add New Product</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 space-y-5">
          <ImageManager images={images} onChange={setImages} />
          <hr className="border-gray-100" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Name *</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                placeholder="Product name"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Slug *</label>
              <input
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                placeholder="product-slug"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-charcoal block mb-1">Short Description</label>
            <input
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-charcoal block mb-1">Full Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold resize-none"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-charcoal block mb-1">SEO Keywords</label>
            <textarea
              rows={2}
              value={form.seoKeywords}
              onChange={(e) => setForm({ ...form, seoKeywords: e.target.value })}
              placeholder="chikankari dress, lucknowi embroidery, hand-embroidered maxi dress, indian ethnic wear..."
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold resize-none"
            />
            <p className="text-[10px] text-charcoal-light mt-1">Comma-separated. Target your primary country market keywords for SEO.</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Price (USD) *</label>
              <input
                type="number"
                value={form.price || ""}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Compare At Price</label>
              <input
                type="number"
                value={form.compareAtPrice || ""}
                onChange={(e) => setForm({ ...form, compareAtPrice: Number(e.target.value) })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                placeholder="Optional"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              >
                <option>Maxi Dress</option>
                <option>A-Line Dress</option>
                <option>Kaftan</option>
                <option>Tunic</option>
                <option>Kurti</option>
                <option>Sharara Set</option>
                <option>Gown</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Fabric</label>
              <select
                value={form.fabric}
                onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              >
                <option>Georgette</option>
                <option>Cotton</option>
                <option>Chiffon</option>
                <option>Mulmul</option>
                <option>Crepe</option>
                <option>Silk Blend</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Embroidery Style</label>
              <input
                value={form.embroideryStyle}
                onChange={(e) => setForm({ ...form, embroideryStyle: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Hours of Handwork</label>
              <input
                type="number"
                value={form.hoursOfHandwork}
                onChange={(e) => setForm({ ...form, hoursOfHandwork: Number(e.target.value) })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-charcoal block mb-1">Colors</label>
              <input
                value={form.colors}
                onChange={(e) => setForm({ ...form, colors: e.target.value })}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                placeholder="Ivory, White"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-charcoal block mb-1">Sizes</label>
            <input
              value={form.sizes}
              onChange={(e) => setForm({ ...form, sizes: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-charcoal block mb-1">Collection</label>
            <select
              value={form.collection}
              onChange={(e) => setForm({ ...form, collection: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gold"
            >
              <option value="">None</option>
              <option value="bridal-chikankari">Bridal Chikankari</option>
              <option value="everyday-elegance">Everyday Elegance</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 sticky bottom-0 bg-white">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-charcoal-light hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!form.name || !form.slug || !form.price || saving}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-charcoal text-ivory hover:bg-charcoal-light disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {saving ? "Adding..." : "Add Product"}
          </button>
        </div>
      </div>
    </div>
  );
}
