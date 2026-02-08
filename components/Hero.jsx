import Link from "next/link";

export default function Hero() {
  return (
    <main className="flex flex-col gap-20">

        {/* Hero Section with Background Image */}
        <section
            className="relative bg-cover bg-center bg-no-repeat h-[600px] flex items-center justify-center"
            style={{ backgroundImage: "url('/images/5.jpeg')" }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content */}
            <div className="relative z-10 text-center text-white px-6">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Victoria Beauty & Aesthetics
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                Advanced beauty and aesthetic treatments in South London. <br />
                Professional care, certified expertise, exceptional results.
            </p>
            <Link
                href="/services"
                className="inline-block px-8 py-4 bg-pink-500 text-white font-semibold rounded-lg hover:bg-pink-600 transition"
            >
                Book an Appointment
            </Link>
            </div>
        </section>
    </main>
  );
}
