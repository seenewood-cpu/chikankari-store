"use client";

import { useState, useEffect } from "react";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { useAdminStore } from "@/lib/admin-store";
import { Save, Check, Upload } from "lucide-react";
import { siteImages as defaultSiteImages } from "@/lib/images";

export default function ImagesPage() {
  const siteImagesFromStore = useAdminStore((s) => s.siteImages);
  const updateSiteImage = useAdminStore((s) => s.updateSiteImage);
  const isLoading = useAdminStore((s) => s.isLoading);
  const loadAll = useAdminStore((s) => s.loadAll);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editUrl, setEditUrl] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const getSrc = (category: string, key: string): string => {
    const found = siteImagesFromStore.find(
      (img) => img.category === category && img.key === key
    );
    if (found) return found.src;

    // Fallback to default static images
    if (category === "hero") return defaultSiteImages.hero.src;
    if (category === "craft" && key in defaultSiteImages.craft) {
      return defaultSiteImages.craft[key as keyof typeof defaultSiteImages.craft].src;
    }
    if (category === "collections" && key in defaultSiteImages.collections) {
      return defaultSiteImages.collections[key as keyof typeof defaultSiteImages.collections].src;
    }
    return "/images/placeholder.svg";
  };

  const getAlt = (category: string, key: string): string => {
    const found = siteImagesFromStore.find(
      (img) => img.category === category && img.key === key
    );
    if (found) return found.alt;
    return "";
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-charcoal-light">Loading images...</p>
      </div>
    );
  }

  const handleEdit = (category: string, key: string, currentSrc: string) => {
    setEditingKey(`${category}.${key}`);
    setEditUrl(currentSrc);
  };

  const handleSave = async () => {
    if (editingKey) {
      const [category, key] = editingKey.split(".");
      await updateSiteImage(category, key, editUrl);
      setEditingKey(null);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const imageSections = [
    {
      title: "Hero",
      items: [
        {
          category: "hero",
          key: "hero",
          label: "Homepage Hero",
        },
      ],
    },
    {
      title: "Craft & Heritage",
      items: [
        { category: "craft", key: "artisan", label: "Artisan Image" },
        { category: "craft", key: "process", label: "Process Image" },
        { category: "craft", key: "fabric", label: "Fabric Image" },
      ],
    },
    {
      title: "Collections",
      items: [
        { category: "collections", key: "bridal-chikankari", label: "Bridal Chikankari" },
        { category: "collections", key: "everyday-elegance", label: "Everyday Elegance" },
      ],
    },
    {
      title: "Products",
      items: Object.keys(defaultSiteImages.products).flatMap((slug) =>
        defaultSiteImages.products[slug as keyof typeof defaultSiteImages.products].images.map((_, i) => ({
          category: "products",
          key: `${slug}.${i}`,
          label: `${slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} — Image ${i + 1}`,
        }))
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-charcoal">Image Manager</h1>
        <p className="text-sm text-charcoal-light mt-1">
          Replace any image by pasting a new URL. Changes are saved to Supabase.
        </p>
      </div>

      {/* Save indicator */}
      {saved && (
        <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 text-sm rounded">
          <Check className="h-4 w-4" />
          Changes saved successfully
        </div>
      )}

      {/* Image Sections */}
      {imageSections.map((section) => (
        <div key={section.title}>
          <h2 className="text-sm font-medium text-charcoal uppercase tracking-wider mb-4">
            {section.title}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {section.items.map((item) => {
              const src = getSrc(item.category, item.key);
              return (
                <div
                  key={item.key}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden"
                >
                  <div className="relative aspect-video bg-ivory-dark">
                    <ImageWithFallback
                      src={src}
                      alt={getAlt(item.category, item.key) || item.label}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-medium text-charcoal mb-1">
                      {item.label}
                    </p>
                    <p className="text-xs text-charcoal-light truncate mb-3">
                      {src}
                    </p>

                    {editingKey === `${item.category}.${item.key}` ? (
                      <div className="space-y-2">
                        <input
                          value={editUrl}
                          onChange={(e) => setEditUrl(e.target.value)}
                          className="w-full border border-gray-300 px-3 py-2 text-xs focus:outline-none focus:border-gold"
                          placeholder="Enter image URL or path"
                        />
                        <p className="text-[10px] text-charcoal-light">
                          Use a URL (https://...) or local path (/images/...)
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={handleSave}
                            className="flex-1 flex items-center justify-center gap-1 bg-charcoal text-ivory px-3 py-1.5 text-xs hover:bg-charcoal-light"
                          >
                            <Save className="h-3 w-3" />
                            Save
                          </button>
                          <button
                            onClick={() => setEditingKey(null)}
                            className="px-3 py-1.5 text-xs text-charcoal-light hover:bg-gray-100"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          handleEdit(item.category, item.key, src)
                        }
                        className="w-full flex items-center justify-center gap-1 border border-gray-200 px-3 py-1.5 text-xs text-charcoal hover:bg-gray-50 transition-colors"
                      >
                        <Upload className="h-3 w-3" />
                        Replace Image
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
