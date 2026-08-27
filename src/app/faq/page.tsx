"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Chikankari?",
    answer:
      "Chikankari is a centuries-old hand-embroidery craft from Lucknow, India. It involves intricate needlework on fine fabrics, creating delicate patterns that range from subtle shadow work to elaborate floral motifs. Each piece is entirely handcrafted by skilled artisans.",
  },
  {
    question: "How long does each piece take to make?",
    answer:
      "Depending on the complexity of the embroidery and the style, each piece takes between 25 to 120 hours of dedicated handwork. Simple tunics may take 25-30 hours, while elaborate bridal gowns can require over 100 hours.",
  },
  {
    question: "Is each piece truly handmade?",
    answer:
      "Yes. Every garment is 100% hand-embroidered by artisan craftspeople in Lucknow. We do not use machines for embroidery. The slight variations in each piece are a testament to its handcrafted nature and make every garment unique.",
  },
  {
    question: "What fabrics do you use?",
    answer:
      "We use the finest natural fabrics including pure georgette, cotton, chiffon, mulmul (fine muslin), crepe, and silk blends. Each fabric is carefully selected to complement the embroidery style and create the best possible drape and comfort.",
  },
  {
    question: "How do I care for my Chikankari garment?",
    answer:
      "We recommend hand washing in cold water with mild detergent, or dry cleaning. Avoid bleaching, tumble drying, and direct sunlight when drying. Iron on low heat with a cloth barrier between the iron and the embroidery. Store in a breathable garment bag.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes, we ship worldwide. Standard shipping takes 5-12 business days depending on your location. Express shipping options are available. Free shipping is offered on orders over $300 (or equivalent in other currencies).",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer returns and exchanges within 14 days of delivery. Items must be unworn, unwashed, and in original condition with all tags attached. Return shipping costs are the responsibility of the customer. Refunds are processed within 5-7 business days.",
  },
  {
    question: "Are customs duties included in the price?",
    answer:
      "No, import duties and taxes are not included in our prices and are the responsibility of the customer. Customs policies vary by country. We recommend checking with your local customs office for more information.",
  },
  {
    question: "Can I request a custom design or size?",
    answer:
      "We offer limited customization for certain pieces. Please contact us at hello@noorchikankari.com with your requirements, and we'll do our best to accommodate your request. Custom orders may take additional time.",
  },
  {
    question: "How do I determine my size?",
    answer:
      "Please refer to our Size Guide for US/UK/EU size conversions and measurement charts. Our garments are designed with a relaxed fit. If you're between sizes, we recommend sizing up. You can also contact us for personalized sizing advice.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Help
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl font-light text-charcoal">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-ivory-dark">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className="font-heading text-lg text-charcoal pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-charcoal-light transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 text-sm leading-relaxed text-charcoal-light">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-charcoal-light mb-4">
            Still have questions?
          </p>
          <a
            href="/contact"
            className="text-sm font-medium text-gold hover:text-gold-light transition-colors underline"
          >
            Contact us
          </a>
        </div>
      </div>
    </div>
  );
}
