/**
 * Centralized image configuration for the Noor Chikankari store.
 *
 * All images used across the site are defined here.
 * To replace via admin panel: fetch this config, update URLs, and re-deploy.
 *
 * Uses local SVG placeholders with embroidery-themed designs.
 * Replace these with your own product photography when available.
 */

export const siteImages = {
  // Homepage Hero
  hero: {
    src: "/images/hero.svg",
    alt: "Noor Chikankari — Handcrafted luxury embroidery from Lucknow",
    width: 1400,
    height: 900,
  },

  // Craft / Storytelling
  craft: {
    artisan: {
      src: "/images/craft-artisan.svg",
      alt: "The Art of Chikankari — hand embroidery craftsmanship",
      width: 800,
      height: 800,
    },
    process: {
      src: "/images/craft-artisan.svg",
      alt: "Traditional Chikankari embroidery process",
      width: 800,
      height: 600,
    },
    fabric: {
      src: "/images/craft-artisan.svg",
      alt: "Fine fabrics with delicate hand embroidery",
      width: 800,
      height: 600,
    },
  },

  // Collections
  collections: {
    "bridal-chikankari": {
      src: "/images/collection-bridal.svg",
      alt: "Bridal Chikankari collection — elegant hand-embroidered wedding wear",
      width: 1200,
      height: 900,
    },
    "everyday-elegance": {
      src: "/images/collection-everyday.svg",
      alt: "Everyday Elegance collection — versatile Chikankari for daily wear",
      width: 1200,
      height: 900,
    },
  },

  // Products — each product gets 2-3 images with embroidery-themed designs
  products: {
    "ethereal-georgette-maxi": {
      images: [
        {
          src: "/images/product-ethereal.svg",
          alt: "Ethereal Georgette Maxi — flowing floor-length silhouette",
        },
        {
          src: "/images/product-ethereal.svg",
          alt: "Ethereal Georgette Maxi — close-up of delicate embroidery detail",
        },
        {
          src: "/images/product-ethereal.svg",
          alt: "Ethereal Georgette Maxi — elegant back view",
        },
      ],
    },
    "lucknowi-cotton-a-line": {
      images: [
        {
          src: "/images/product-ethereal.svg",
          alt: "Lucknowi Cotton A-Line — breathable cotton with classic embroidery",
        },
        {
          src: "/images/product-ethereal.svg",
          alt: "Lucknowi Cotton A-Line — detail of hand-stitched patterns",
        },
      ],
    },
    "bridal-chiffon-gown": {
      images: [
        {
          src: "/images/collection-bridal.svg",
          alt: "Bridal Chiffon Gown — flowing bridal silhouette with embroidery",
        },
        {
          src: "/images/collection-bridal.svg",
          alt: "Bridal Chiffon Gown — intricate hand embroidery details",
        },
        {
          src: "/images/collection-bridal.svg",
          alt: "Bridal Chiffon Gown — full-length bridal elegance",
        },
      ],
    },
    "mulmul-kaftan": {
      images: [
        {
          src: "/images/product-ethereal.svg",
          alt: "Mulmul Kaftan — relaxed silhouette with delicate embroidery",
        },
        {
          src: "/images/product-ethereal.svg",
          alt: "Mulmul Kaftan — close-up of hand-stitched embroidery",
        },
      ],
    },
    "crepe-sharara-set": {
      images: [
        {
          src: "/images/product-ethereal.svg",
          alt: "Crepe Sharara Set — opulent traditional embroidery",
        },
        {
          src: "/images/product-ethereal.svg",
          alt: "Crepe Sharara Set — detailed handwork on flowing trousers",
        },
      ],
    },
    "cotton-tunic-delicate": {
      images: [
        {
          src: "/images/product-ethereal.svg",
          alt: "Delicate Cotton Tunic — versatile embroidered tunic",
        },
        {
          src: "/images/product-ethereal.svg",
          alt: "Delicate Cotton Tunic — close-up of fine embroidery details",
        },
      ],
    },
  },

  // Trust / UI
  ui: {
    ogImage: {
      src: "/images/hero.svg",
      alt: "Noor — Authentic Lucknowi Chikankari",
      width: 1200,
      height: 630,
    },
  },
} as const;

export type SiteImages = typeof siteImages;
