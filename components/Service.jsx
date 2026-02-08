import Link from "next/link";

export default function Services() {
  return (
    <section className="py-24" style={{ backgroundColor: "#f8f7f6" }}>
      <div className="max-w-5xl mx-auto px-6 text-center space-y-8">
        
        {/* Title */}
        <h2 className="text-4xl font-bold text-neutral-900">
          Our Services
        </h2>

        {/* Summary */}
        <p className="text-lg text-neutral-700 leading-relaxed max-w-3xl mx-auto">
          We offer a curated selection of professional beauty and aesthetic treatments
          designed to enhance your natural features, restore confidence, and deliver
          refined, long-lasting results in a calm environment.
        </p>

        {/* Single Card */}
        <div className="bg-white rounded-2xl shadow-md p-10 mt-10">
          {/* <h3 className="text-2xl font-semibold text-neutral-900 mb-6">
            Services We Offer
          </h3> */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm font-medium text-neutral-700">
            <span>Lashes</span>
            <span>Waxing</span>
            <span>Botox</span>
            <span>Fillers</span>
            <span>Brows</span>
            <span>Lips</span>
            <span>Facials</span>
            <span>Platelet-Rich Plasma (PRP)</span>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          href="/services"
          className="inline-block mt-12 px-12 py-4 font-semibold rounded-full transition"
          style={{ backgroundColor: "#cca040", color: "#000" }}
        >
          View Full Services
        </Link>
      </div>
    </section>
  );
}
