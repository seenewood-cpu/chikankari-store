export default function ShippingReturnsPage() {
  const shippingZones = [
    {
      region: "United States",
      standard: "5-7 business days",
      express: "2-3 business days",
      freeOver: "$300",
      standardCost: "$15",
      expressCost: "$35",
      customs: "Import duties may apply. Noor is not responsible for customs fees.",
    },
    {
      region: "United Kingdom",
      standard: "7-10 business days",
      express: "3-5 business days",
      freeOver: "£250",
      standardCost: "£12",
      expressCost: "£30",
      customs: "VAT may be charged at delivery.",
    },
    {
      region: "UAE & GCC",
      standard: "7-12 business days",
      express: "4-6 business days",
      freeOver: "AED 1,100",
      standardCost: "AED 55",
      expressCost: "AED 130",
      customs: "No customs duties for most items.",
    },
    {
      region: "India",
      standard: "3-5 business days",
      express: "1-2 business days",
      freeOver: "₹15,000",
      standardCost: "₹200",
      expressCost: "₹500",
      customs: "N/A",
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold mb-3">
            Policies
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl font-light text-charcoal">
            Shipping & Returns
          </h1>
        </div>

        {/* Shipping */}
        <section className="mb-16">
          <h2 className="font-heading text-2xl font-light text-charcoal mb-6">
            International Shipping
          </h2>
          <p className="text-sm text-charcoal-light mb-8">
            We ship worldwide from India. All orders are carefully packaged in
            branded garment bags to ensure your piece arrives in perfect condition.
          </p>

          <div className="space-y-6">
            {shippingZones.map((zone, i) => (
              <div key={i} className="border border-ivory-dark p-6">
                <h3 className="font-heading text-lg text-charcoal mb-3">
                  {zone.region}
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-charcoal-light">Standard Shipping</p>
                    <p className="text-charcoal font-medium">{zone.standard}</p>
                    <p className="text-xs text-charcoal-light mt-1">
                      {zone.standardCost} (free over {zone.freeOver})
                    </p>
                  </div>
                  <div>
                    <p className="text-charcoal-light">Express Shipping</p>
                    <p className="text-charcoal font-medium">{zone.express}</p>
                    <p className="text-xs text-charcoal-light mt-1">
                      {zone.expressCost}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-sage-dark">
                  {zone.customs}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Returns */}
        <section>
          <h2 className="font-heading text-2xl font-light text-charcoal mb-6">
            Returns & Exchanges
          </h2>
          <div className="space-y-4 text-sm text-charcoal-light">
            <p>
              We want you to love your Chikankari piece. If you&apos;re not
              completely satisfied, we offer returns and exchanges within 14 days
              of delivery.
            </p>
            <div className="space-y-2">
              <p>• Items must be unworn, unwashed, and in original condition</p>
              <p>• All original tags must be attached</p>
              <p>• Items must be returned in the original packaging</p>
              <p>• Return shipping costs are the responsibility of the customer</p>
              <p>• Refunds are processed within 5-7 business days of receipt</p>
            </div>
            <p>
              For hygiene reasons, we cannot accept returns on items that have
              been worn, washed, or altered in any way.
            </p>
            <p className="mt-4">
              <strong>To initiate a return:</strong> Contact us at
              returns@noorchikankari.com with your order number and reason for
              return. We&apos;ll provide a return authorization and instructions.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
