import { siteImages } from "./images";

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number; // USD base price
  compareAtPrice?: number;
  description: string;
  shortDescription: string;
  images: string[];
  category: string;
  fabric: string;
  embroideryStyle: string;
  hoursOfHandwork: number;
  colors: string[];
  sizes: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestseller?: boolean;
  collection?: string;
  seoKeywords?: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  imageUrl?: string;
}

export const embroideryStyles = [
  "Jaali",
  "Murri",
  "Tepchi",
  "Hool",
  "Bakhiya",
  "Shadow Work",
] as const;

export const fabrics = [
  "Georgette",
  "Cotton",
  "Chiffon",
  "Mulmul",
  "Crepe",
  "Silk Blend",
] as const;

export const categories = [
  "Maxi Dress",
  "A-Line Dress",
  "Kaftan",
  "Tunic",
  "Kurti",
  "Sharara Set",
  "Gown",
] as const;

// Placeholder products
export const products: Product[] = [
  {
    id: "1",
    slug: "ethereal-georgette-maxi",
    name: "Ethereal Georgette Maxi",
    price: 285,
    compareAtPrice: 340,
    description:
      "A breathtaking floor-length maxi dress in pure georgette, adorned with intricate Jaali and Tepchi hand embroidery. Each piece takes approximately 45 hours of skilled artisan work. The delicate floral patterns cascade from the bodice to the hem, creating an ethereal silhouette perfect for special occasions.",
    shortDescription:
      "Pure georgette maxi with Jaali and Tepchi embroidery. 45 hours of handwork.",
    images: siteImages.products["ethereal-georgette-maxi"].images.map((img) => img.src),
    category: "Maxi Dress",
    fabric: "Georgette",
    embroideryStyle: "Jaali",
    hoursOfHandwork: 45,
    colors: ["Ivory", "Dusty Rose", "Sage"],
    sizes: ["XS", "S", "M", "L", "XL"],
    inStock: true,
    rating: 4.9,
    reviewCount: 47,
    isNew: true,
    isBestseller: true,
    collection: "everyday-elegance",
  },
  {
    id: "2",
    slug: "lucknowi-cotton-a-line",
    name: "Lucknowi Cotton A-Line",
    price: 195,
    description:
      "A comfortable yet elegant A-line dress in breathable cotton, featuring classic Murri and Bakhiya embroidery. Perfect for daytime events and casual elegance. Approximately 30 hours of meticulous handwork.",
    shortDescription:
      "Breathable cotton A-line with Murri and Bakhiya embroidery.",
    images: siteImages.products["lucknowi-cotton-a-line"].images.map((img) => img.src),
    category: "A-Line Dress",
    fabric: "Cotton",
    embroideryStyle: "Murri",
    hoursOfHandwork: 30,
    colors: ["White", "Lemon", "Powder Blue"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    inStock: true,
    rating: 4.8,
    reviewCount: 32,
    isBestseller: true,
    collection: "everyday-elegance",
  },
  {
    id: "3",
    slug: "bridal-chiffon-gown",
    name: "Bridal Chiffon Gown",
    price: 650,
    description:
      "A stunning bridal gown in luxurious chiffon, featuring elaborate Jaali, Hool, and Shadow Work embroidery. This masterpiece requires over 120 hours of dedicated artisan craftsmanship, making each piece truly unique.",
    shortDescription:
      "Luxurious chiffon bridal gown with Jaali, Hool, and Shadow Work.",
    images: siteImages.products["bridal-chiffon-gown"].images.map((img) => img.src),
    category: "Gown",
    fabric: "Chiffon",
    embroideryStyle: "Shadow Work",
    hoursOfHandwork: 120,
    colors: ["Ivory", "Champagne"],
    sizes: ["XS", "S", "M", "L"],
    inStock: true,
    rating: 5.0,
    reviewCount: 18,
    isNew: true,
    collection: "bridal-chikankari",
  },
  {
    id: "4",
    slug: "mulmul-kaftan",
    name: "Mulmul Kaftan",
    price: 225,
    description:
      "A relaxed yet refined kaftan in soft mulmul cotton, adorned with delicate Tepchi and Bakhiya embroidery. Ideal for resort wear or elegant lounging. Approximately 35 hours of hand embroidery.",
    shortDescription: "Soft mulmul kaftan with Tepchi and Bakhiya embroidery.",
    images: siteImages.products["mulmul-kaftan"].images.map((img) => img.src),
    category: "Kaftan",
    fabric: "Mulmul",
    embroideryStyle: "Tepchi",
    hoursOfHandwork: 35,
    colors: ["Sand", "Blush", "Sage"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    rating: 4.7,
    reviewCount: 24,
    collection: "everyday-elegance",
  },
  {
    id: "5",
    slug: "crepe-sharara-set",
    name: "Crepe Sharara Set",
    price: 380,
    description:
      "An opulent sharara set in premium crepe, featuring a combination of Jaali and Murri embroidery across the tunic and wide-leg trousers. Approximately 60 hours of skilled handwork per set.",
    shortDescription:
      "Premium crepe sharara set with Jaali and Murri embroidery.",
    images: siteImages.products["crepe-sharara-set"].images.map((img) => img.src),
    category: "Sharara Set",
    fabric: "Crepe",
    embroideryStyle: "Jaali",
    hoursOfHandwork: 60,
    colors: ["Dusty Rose", "Emerald", "Midnight Blue"],
    sizes: ["XS", "S", "M", "L", "XL"],
    inStock: true,
    rating: 4.9,
    reviewCount: 15,
    isNew: true,
    collection: "bridal-chikankari",
  },
  {
    id: "6",
    slug: "cotton-tunic-delicate",
    name: "Delicate Cotton Tunic",
    price: 165,
    description:
      "A versatile cotton tunic featuring fine Hool and Tepchi embroidery. Perfect for pairing with trousers or denim. Approximately 25 hours of artisan handwork.",
    shortDescription: "Versatile cotton tunic with Hool and Tepchi embroidery.",
    images: siteImages.products["cotton-tunic-delicate"].images.map((img) => img.src),
    category: "Tunic",
    fabric: "Cotton",
    embroideryStyle: "Hool",
    hoursOfHandwork: 25,
    colors: ["White", "Ivory", "Lavender"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    inStock: true,
    rating: 4.6,
    reviewCount: 41,
    isBestseller: true,
  },
];

export const collections = [
  {
    slug: "bridal-chikankari",
    name: "Bridal Chikankari",
    description:
      "Exquisite hand-embroidered pieces for the modern bride. Each garment is a labor of love, crafted over weeks by master artisans.",
    image: siteImages.collections["bridal-chikankari"].src,
    productCount: 24,
  },
  {
    slug: "everyday-elegance",
    name: "Everyday Elegance",
    description:
      "Versatile chikankari pieces for daily wear. Light, breathable, and effortlessly beautiful.",
    image: siteImages.collections["everyday-elegance"].src,
    productCount: 36,
  },
];

export const reviews: Review[] = [
  {
    id: "1",
    productId: "1",
    author: "Sarah M.",
    rating: 5,
    comment:
      "Absolutely stunning! The embroidery detail is incredible and the georgette drapes beautifully. Worth every penny.",
    date: "2024-12-15",
    verified: true,
  },
  {
    id: "2",
    productId: "1",
    author: "Fatima A.",
    rating: 5,
    comment:
      "I bought this for my sister's wedding and received so many compliments. The craftsmanship is truly exceptional.",
    date: "2024-11-28",
    verified: true,
  },
  {
    id: "3",
    productId: "2",
    author: "Emma R.",
    rating: 5,
    comment:
      "Perfect for summer events. The cotton is so soft and the embroidery is delicate yet visible. Beautiful piece.",
    date: "2024-12-01",
    verified: true,
  },
  {
    id: "4",
    productId: "3",
    author: "Priya K.",
    rating: 5,
    comment:
      "My wedding dress was absolutely perfect. The Shadow Work detailing is mesmerizing. Thank you for making my day so special.",
    date: "2024-10-20",
    verified: true,
  },
];
