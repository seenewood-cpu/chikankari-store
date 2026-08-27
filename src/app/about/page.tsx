export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Our Story
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl font-light text-charcoal">
            About Noor
          </h1>
        </div>

        <div className="prose prose-charcoal max-w-none space-y-12">
          <section>
            <h2 className="font-heading text-2xl font-light text-charcoal mb-4">
              Born from Heritage
            </h2>
            <p className="text-base leading-relaxed text-charcoal-light">
              Noor was founded with a singular vision: to bring the extraordinary
              art of Lucknowi Chikankari to the world. Born from a deep
              reverence for this centuries-old craft, we work directly with
              artisan communities in Lucknow, India, to create garments that
              honor tradition while embracing modern design.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-light text-charcoal mb-4">
              Our Mission
            </h2>
            <p className="text-base leading-relaxed text-charcoal-light">
              Every garment we create tells a story — of patient hands, of
              techniques refined over generations, of a craft that has survived
              centuries of change. We believe that true luxury lies not in logos
              or trends, but in the irreplaceable value of human artistry.
            </p>
            <p className="text-base leading-relaxed text-charcoal-light mt-4">
              Our mission is twofold: to preserve and celebrate the art of
              Chikankari by providing sustainable livelihoods for artisans, and
              to offer the world garments of unparalleled beauty and
              craftsmanship.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-light text-charcoal mb-4">
              Our Values
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Authenticity",
                  text: "Every piece is genuinely hand-embroidered by skilled artisans in Lucknow. No machine shortcuts, no mass production.",
                },
                {
                  title: "Sustainability",
                  text: "We use natural fabrics, support fair wages, and create garments designed to last a lifetime — not a season.",
                },
                {
                  title: "Heritage",
                  text: "We are custodians of a living tradition. Each purchase directly supports the artisans and communities who keep this craft alive.",
                },
              ].map((value, i) => (
                <div key={i}>
                  <h3 className="font-heading text-lg text-charcoal mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-charcoal-light">
                    {value.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="text-center bg-cream py-12 px-8">
            <h2 className="font-heading text-2xl font-light text-charcoal mb-4">
              Timezone-Aware Support
            </h2>
            <p className="text-sm text-charcoal-light">
              Our team responds to all inquiries within 24 hours (IST).
              Whether you&apos;re in New York, London, or Dubai — we&apos;re here to help.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
