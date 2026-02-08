import Link from "next/link";

export default function Products() {
  return (
    <section className="py-24" style={{ backgroundColor: "#f2f0ee" }}>
      <div className="max-w-5xl mx-auto px-6 text-center space-y-12">
        
        {/* Title */}
        <h2 className="text-4xl font-bold text-neutral-900">
          Our Products
        </h2>

        {/* Intro */}
        <p className="text-lg text-neutral-700 leading-relaxed max-w-3xl mx-auto">
          Discover our carefully selected range of professional skincare and beauty products,
          used and trusted in our business. Each product is chosen to support your treatments,
          maintain results at home, and enhance your natural beauty.
        </p>

        {/* Product List (Clean Grid with bullets) */}
        <div className="text-left">
          <h3 className="text-2xl font-semibold text-neutral-900 mb-6 text-center">
            Products
          </h3>
          <ul className="list-disc list-inside grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-neutral-800 font-medium text-sm">
            <li>La Roche-Posay SPF 50+ Ultra Protection Invisible Fluid Cream</li>
            <li>Victoria&apos;s Brow Fix Gel</li>
            <li>Victoria&apos;s Lash & Brow Shampoo</li>
            <li>Victoria&apos;s Lip Oil – Aloe & Mango</li>
            <li>Victoria&apos;s Lip Oil – Green Apple & Cherry</li>
            <li>Victoria&apos;s Lip Oil – Mint & Raspberry</li>
            <li>Victoria&apos;s Lip Oil – Passion Fruit</li>
            <li>Victoria&apos;s Lip Oil – Strawberry</li>
          </ul>
        </div>

        {/* CTA */}
        <Link
          href="/products"
          className="inline-block mt-12 px-12 py-4 font-semibold rounded-full transition"
          style={{ backgroundColor: "#cca040", color: "#000" }}
        >
          Explore Products
        </Link>
      </div>
    </section>
  );
}
