"use client";

import { useState } from "react";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Truck, Shield, Heart } from "lucide-react";
import { useProducts } from "@/lib/hooks";
import { siteImages } from "@/lib/images";
import { Product } from "@/lib/data";
import ProductCard from "@/components/product/ProductCard";
import ProductModal from "@/components/product/ProductModal";
import Button from "@/components/ui/Button";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 },
};

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const products = useProducts();
  const bestsellers = products.filter((p) => p.isBestseller);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-ivory-dark" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-4">
                Handcrafted in Lucknow
              </p>
              <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.1] text-charcoal">
                The Art of
                <br />
                <span className="font-medium italic">Chikankari</span>
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-charcoal-light">
                Centuries of artisan heritage, meticulously hand-embroidered
                onto the finest fabrics. Each piece tells a story of patience,
                skill, and timeless beauty.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/shop">
                  <Button size="lg">
                    Shop Collection
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/our-craft">
                  <Button variant="outline" size="lg">
                    Our Story
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-[3/4] max-w-md ml-auto">
                <div className="absolute inset-0 bg-sage/20 translate-x-4 translate-y-4" />
                <ImageWithFallback
                  src={siteImages.hero.src}
                  alt={siteImages.hero.alt}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-ivory-dark bg-cream py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { icon: Truck, text: "Worldwide Shipping" },
              { icon: Shield, text: "Authenticity Guaranteed" },
              { icon: Heart, text: "Handcrafted with Love" },
              { icon: Star, text: "4.9★ Customer Rating" },
            ].map((item, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex items-center gap-3 justify-center"
              >
                <item.icon className="h-5 w-5 text-gold" />
                <span className="text-xs font-medium uppercase tracking-wider text-charcoal-light">
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
              Most Loved
            </p>
            <h2 className="font-heading text-4xl font-light text-charcoal">
              Bestsellers
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>

          <motion.div {...fadeUp} className="text-center mt-12">
            <Link href="/shop">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
              Browse By
            </p>
            <h2 className="font-heading text-4xl font-light text-charcoal">
              Categories
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from(new Set(products.map((p) => p.category)))
              .map((category) => ({
                name: category,
                count: products.filter((p) => p.category === category).length,
                slug: category.toLowerCase().replace(/\s+/g, "-"),
              }))
              .map((cat, i) => (
                <motion.div
                  key={cat.name}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  <Link
                    href={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="group block bg-ivory p-6 text-center hover:bg-sage/10 transition-colors"
                  >
                    <h3 className="font-heading text-base font-medium text-charcoal group-hover:text-sage-dark transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-xs text-charcoal-light">
                      {cat.count} {cat.count === 1 ? "piece" : "pieces"}
                    </p>
                  </Link>
                </motion.div>
              ))}
          </div>

          <motion.div {...fadeUp} className="text-center mt-8">
            <Link href="/shop">
              <Button variant="outline">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Brand Story Teaser */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              {...fadeUp}
              className="relative aspect-square max-w-lg"
            >
              <ImageWithFallback
                src={siteImages.craft.artisan.src}
                alt={siteImages.craft.artisan.alt}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>

            <motion.div {...fadeUp}>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
                Heritage
              </p>
              <h2 className="font-heading text-4xl font-light text-charcoal mb-6">
                A Craft That
                <br />
                <span className="italic">Transcends Time</span>
              </h2>
              <p className="text-base leading-relaxed text-charcoal-light mb-4">
                Chikankari is more than embroidery — it is a living tradition
                passed down through generations of artisans in Lucknow, India.
                Each stitch carries the weight of centuries, each pattern tells
                a story of devotion to craft.
              </p>
              <p className="text-base leading-relaxed text-charcoal-light mb-8">
                Our artisans work for 25 to 120 hours per garment, using
                techniques that have remained unchanged since the Mughal era.
                When you wear Noor, you wear history.
              </p>
              <Link href="/our-craft">
                <Button variant="outline">
                  Discover Our Craft
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
              Curated For You
            </p>
            <h2 className="font-heading text-4xl font-light text-charcoal">
              Collections
            </h2>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                slug: "bridal-chikankari",
                name: "Bridal Chikankari",
                description: "Exquisite pieces for the modern bride",
                image: siteImages.collections["bridal-chikankari"].src,
              },
              {
                slug: "everyday-elegance",
                name: "Everyday Elegance",
                description: "Versatile pieces for daily wear",
                image: siteImages.collections["everyday-elegance"].src,
              },
            ].map((collection, i) => (
              <motion.div
                key={collection.slug}
                {...fadeUp}
                transition={{ duration: 0.8, delay: i * 0.2 }}
              >
                <Link
                  href={`/collections/${collection.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden"
                >
                  <ImageWithFallback
                    src={collection.image}
                    alt={collection.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8">
                    <h3 className="font-heading text-3xl font-light text-white">
                      {collection.name}
                    </h3>
                    <p className="mt-2 text-sm text-white/70">
                      {collection.description}
                    </p>
                    <span className="mt-4 inline-flex items-center text-xs font-medium uppercase tracking-wider text-gold">
                      Explore
                      <ArrowRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
              What They Say
            </p>
            <h2 className="font-heading text-4xl font-light text-charcoal">
              Testimonials
            </h2>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Sarah M.",
                location: "New York, USA",
                text: "Absolutely stunning! The embroidery detail is incredible and the georgette drapes beautifully. Worth every penny.",
                rating: 5,
              },
              {
                name: "Fatima A.",
                location: "Dubai, UAE",
                text: "I bought this for my sister's wedding and received so many compliments. The craftsmanship is truly exceptional.",
                rating: 5,
              },
              {
                name: "Emma R.",
                location: "London, UK",
                text: "Perfect for summer events. The cotton is so soft and the embroidery is delicate yet visible. Beautiful piece.",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="bg-ivory p-8"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-charcoal-light italic mb-6">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <p className="text-sm font-medium text-charcoal">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-charcoal-light">
                    {testimonial.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
              Stay Connected
            </p>
            <h2 className="font-heading text-3xl font-light text-charcoal mb-4">
              Join Our World
            </h2>
            <p className="text-sm text-charcoal-light mb-8">
              Subscribe for exclusive access to new collections, artisan
              stories, and a 10% welcome discount.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                aria-label="Email address"
              />
              <Button type="submit">Subscribe</Button>
            </form>
            <p className="mt-4 text-xs text-charcoal-light">
              By subscribing, you agree to our Privacy Policy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Quick View Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}
