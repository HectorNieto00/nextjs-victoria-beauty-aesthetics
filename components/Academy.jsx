import Link from "next/link";

export default function Academy() {
  return (
    <section className="py-24" style={{ backgroundColor: "#f8f7f6" }}>
      <div className="max-w-5xl mx-auto px-6 text-center space-y-12">

        {/* Title */}
        <h2 className="text-4xl font-bold text-neutral-900">
          Certification
        </h2>

        {/* Intro */}
        <p className="text-lg text-neutral-700 leading-relaxed max-w-3xl mx-auto">
          Learn with Victoria’s guidance and earn your certification. Our certification is designed to be practical, professional, and easy to follow at your own pace.
        </p>

        {/* Certification Card */}
        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-lg transition mx-auto max-w-3xl text-left space-y-6">
          
          <h3 className="text-2xl font-semibold text-pink-600">
            Microblading & Aquarelle Lips Certification
          </h3>

          <p className="text-neutral-700">
            Master the semi-permanent cosmetic techniques that enhance natural beauty. This course covers:
          </p>

          <ul className="list-disc list-inside text-neutral-700 space-y-2">
            <li>Semi-permanent Microblading technique for eyebrows.</li>
            <li>Aquarelle Lips semi-permanent tinting technique.</li>
            <li>Theory, practical sessions, and final certification.</li>
            <li>Professional tips for safe and luxurious client experiences.</li>
          </ul>

          <p className="text-neutral-700">
            Suitable for beginners and professionals looking to expand their skills in beauty treatments.
          </p>
        </div>

        {/* CTA Button */}
        <Link
          href="/academy"
          className="inline-block mt-12 px-12 py-4 font-semibold rounded-full transition"
          style={{ backgroundColor: "#cca040", color: "#000" }}
        >
          Explore Certification
        </Link>
      </div>
    </section>
  );
}
