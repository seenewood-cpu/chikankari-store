export default function SizeGuidePage() {
  const sizes = [
    { size: "XS", us: "0-2", uk: "4-6", eu: "32-34", bust: '31-32"', waist: '24-25"', hips: '34-35"' },
    { size: "S", us: "4-6", uk: "8-10", eu: "36-38", bust: '33-34"', waist: '26-27"', hips: '36-37"' },
    { size: "M", us: "8-10", uk: "12-14", eu: "40-42", bust: '35-36"', waist: '28-29"', hips: '38-39"' },
    { size: "L", us: "12-14", uk: "16-18", eu: "44-46", bust: '37-39"', waist: '30-32"', hips: '40-42"' },
    { size: "XL", us: "16-18", uk: "20-22", eu: "48-50", bust: '40-42"', waist: '33-35"', hips: '43-45"' },
    { size: "XXL", us: "20-22", uk: "24-26", eu: "52-54", bust: '43-45"', waist: '36-38"', hips: '46-48"' },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Sizing
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl font-light text-charcoal">
            Size Guide
          </h1>
        </div>

        <div className="mb-8 text-center">
          <p className="text-sm text-charcoal-light">
            Our garments are designed with a relaxed, comfortable fit. If you
            fall between sizes, we recommend sizing up for a more flowing
            silhouette.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ivory-dark">
                <th className="py-3 px-4 text-left text-xs font-medium uppercase tracking-wider text-charcoal">
                  Our Size
                </th>
                <th className="py-3 px-4 text-left text-xs font-medium uppercase tracking-wider text-charcoal">
                  US
                </th>
                <th className="py-3 px-4 text-left text-xs font-medium uppercase tracking-wider text-charcoal">
                  UK
                </th>
                <th className="py-3 px-4 text-left text-xs font-medium uppercase tracking-wider text-charcoal">
                  EU
                </th>
                <th className="py-3 px-4 text-left text-xs font-medium uppercase tracking-wider text-charcoal">
                  Bust
                </th>
                <th className="py-3 px-4 text-left text-xs font-medium uppercase tracking-wider text-charcoal">
                  Waist
                </th>
                <th className="py-3 px-4 text-left text-xs font-medium uppercase tracking-wider text-charcoal">
                  Hips
                </th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-ivory-dark hover:bg-ivory-dark/50 transition-colors"
                >
                  <td className="py-3 px-4 font-medium text-charcoal">
                    {row.size}
                  </td>
                  <td className="py-3 px-4 text-charcoal-light">{row.us}</td>
                  <td className="py-3 px-4 text-charcoal-light">{row.uk}</td>
                  <td className="py-3 px-4 text-charcoal-light">{row.eu}</td>
                  <td className="py-3 px-4 text-charcoal-light">{row.bust}</td>
                  <td className="py-3 px-4 text-charcoal-light">{row.waist}</td>
                  <td className="py-3 px-4 text-charcoal-light">{row.hips}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 bg-cream p-8">
          <h2 className="font-heading text-xl text-charcoal mb-4">
            How to Measure
          </h2>
          <div className="grid gap-6 md:grid-cols-3 text-sm text-charcoal-light">
            <div>
              <p className="font-medium text-charcoal mb-1">Bust</p>
              <p>
                Measure around the fullest part of your chest, keeping the tape
                horizontal.
              </p>
            </div>
            <div>
              <p className="font-medium text-charcoal mb-1">Waist</p>
              <p>
                Measure around the narrowest part of your natural waistline,
                above the hips.
              </p>
            </div>
            <div>
              <p className="font-medium text-charcoal mb-1">Hips</p>
              <p>
                Measure around the fullest part of your hips, keeping the tape
                horizontal.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-charcoal-light">
            Need help?{" "}
            <a
              href="/contact"
              className="text-gold hover:text-gold-light transition-colors underline"
            >
              Contact us
            </a>{" "}
            for personalized sizing advice.
          </p>
        </div>
      </div>
    </div>
  );
}
