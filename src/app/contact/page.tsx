"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with Resend/SendGrid
    setSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Get in Touch
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl font-light text-charcoal">
            Contact Us
          </h1>
          <p className="mt-4 text-sm text-charcoal-light">
            We respond to all inquiries within 24 hours (IST).
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {submitted ? (
              <div className="bg-cream p-8 text-center">
                <h2 className="font-heading text-2xl text-charcoal mb-4">
                  Thank You
                </h2>
                <p className="text-sm text-charcoal-light">
                  Your message has been sent. We&apos;ll get back to you within
                  24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                    Subject
                  </label>
                  <select className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-sage">
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Returns & Exchanges</option>
                    <option>Wholesale</option>
                    <option>Press & Media</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-wider text-charcoal block mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="w-full border border-ivory-dark bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light focus:outline-none focus:border-sage resize-none"
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-heading text-xl text-charcoal mb-3">
                Email
              </h2>
              <p className="text-sm text-charcoal-light">
                hello@noorchikankari.com
              </p>
            </div>
            <div>
              <h2 className="font-heading text-xl text-charcoal mb-3">
                Response Time
              </h2>
              <p className="text-sm text-charcoal-light">
                We respond within 24 hours (IST).
                <br />
                Monday – Saturday, 10 AM – 6 PM IST.
              </p>
            </div>
            <div>
              <h2 className="font-heading text-xl text-charcoal mb-3">
                Atelier
              </h2>
              <p className="text-sm text-charcoal-light">
                {/* TODO: Add actual address */}
                Lucknow, Uttar Pradesh, India
              </p>
            </div>
            <div className="bg-cream p-6">
              <h3 className="font-heading text-lg text-charcoal mb-2">
                Wholesale & Press
              </h3>
              <p className="text-sm text-charcoal-light">
                For wholesale inquiries or press features, please email
                wholesale@noorchikankari.com
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
