export default function OurCraftPage() {
  const steps = [
    {
      number: "01",
      title: "Fabric Selection",
      description:
        "Each piece begins with the finest fabrics — pure georgette, cotton, chiffon, and mulmul sourced from trusted mills.",
    },
    {
      number: "02",
      title: "Pattern Tracing",
      description:
        "Artisans trace intricate patterns onto the fabric using traditional wooden blocks and natural ink, mapping every stitch before work begins.",
    },
    {
      number: "03",
      title: "Hand Embroidery",
      description:
        "Using techniques passed down through generations — Jaali, Murri, Tepchi, Hool, Bakhiya, and Shadow Work — each artisan brings the pattern to life stitch by stitch.",
    },
    {
      number: "04",
      title: "Washing & Finishing",
      description:
        "Completed pieces are carefully washed to remove tracing marks, then pressed and finished to reveal the embroidery's true beauty.",
    },
  ];

  const embroideryTypes = [
    {
      name: "Jaali",
      description:
        "A net-like pattern created by pulling threads to form delicate, lace-like openwork. One of the most intricate Chikankari techniques.",
    },
    {
      name: "Murri",
      description:
        "Small, raised knots that create a textured, three-dimensional surface. Often used to fill floral centers and borders.",
    },
    {
      name: "Tepchi",
      description:
        "A simple running stitch that creates flowing, linear patterns. The foundation of most Chikankari designs.",
    },
    {
      name: "Hool",
      description:
        "Tiny, eyelet-like holes created by carefully cutting and stitching around small circles in the fabric.",
    },
    {
      name: "Bakhiya",
      description:
        "A shadow work technique where stitches are made on the reverse side, creating a soft, shadowed effect on the front.",
    },
    {
      name: "Shadow Work",
      description:
        "Delicate, translucent embroidery that creates an ethereal, shadowed appearance when light passes through the fabric.",
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-20">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Heritage
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light text-charcoal mb-6">
            The Art of <span className="italic">Chikankari</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base leading-relaxed text-charcoal-light">
            A living tradition from Lucknow, India — Chikankari is a
            centuries-old hand-embroidery craft that transforms simple fabric
            into wearable art. Each piece carries the devotion of skilled
            artisans who have perfected their craft over generations.
          </p>
        </div>

        {/* Process Steps */}
        <section className="mb-24">
          <h2 className="font-heading text-3xl font-light text-charcoal text-center mb-16">
            The Process
          </h2>
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <span className="font-heading text-5xl font-light text-sage/40">
                  {step.number}
                </span>
                <h3 className="font-heading text-xl text-charcoal mt-4 mb-3">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-charcoal-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Embroidery Types */}
        <section className="mb-24 bg-cream py-16 px-8">
          <h2 className="font-heading text-3xl font-light text-charcoal text-center mb-16">
            Embroidery Styles
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {embroideryTypes.map((type, i) => (
              <div key={i} className="bg-ivory p-6">
                <h3 className="font-heading text-xl text-charcoal mb-3">
                  {type.name}
                </h3>
                <p className="text-sm leading-relaxed text-charcoal-light">
                  {type.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Artisan Section */}
        <section className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl font-light text-charcoal mb-6">
            Our Artisans
          </h2>
          <p className="text-base leading-relaxed text-charcoal-light mb-8">
            Behind every stitch is a master artisan — women and men who have
            dedicated their lives to preserving this extraordinary craft. We
            work directly with artisan cooperatives in Lucknow, ensuring fair
            wages and dignified working conditions.
          </p>
          {/* TODO: Replace with actual artisan photos/videos when available */}
          <div className="aspect-video bg-ivory-dark flex items-center justify-center">
            <p className="text-sm text-charcoal-light">
              Artisan video & photo gallery — coming soon
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
