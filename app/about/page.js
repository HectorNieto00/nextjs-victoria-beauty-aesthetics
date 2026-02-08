import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20 space-y-20">
      {/* Page Title */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-pink-600 mb-4">About Us</h1>
        <p className="text-neutral-600 max-w-2xl mx-auto">
          Learn more about Victoria Beauty and Aesthetics and our founder, Jessica Miranda.
        </p>
      </section>

      {/* Business Description Section */}
      <section className="flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 space-y-4 order-2 md:order-1">
          <p className="text-neutral-700">
            At Victoria Beauty and Aesthetics, beauty isn’t just a service, it’s an experience. From the moment you step through our doors, 
            you’ll be greeted with warmth, professionalism, and a passion for personalised care.
          </p>
          <p className="text-neutral-700">
            We specialise in a wide range of beauty and aesthetics treatments tailored to your unique style and needs, including:
            Eyelash extensions, Brows, Pigmentation, Facials, Depilations, Botox, Fillers, and more.
          </p>
          <p className="text-neutral-700">
            Our team of highly trained and creative beauty specialists are committed to delivering exceptional results using top-quality products and the latest techniques. 
            We believe that beauty should empower, enhancing your natural features to make you feel confident, radiant, and authentically you.
          </p>
        </div>

        <div className="flex-1 relative w-full h-80 md:h-96 rounded-2xl shadow-lg overflow-hidden order-1 md:order-2">
          <Image
            src="/images/business.png"
            alt="Victoria Beauty and Aesthetics"
            layout="fill"
            objectFit="cover"
            className="rounded-2xl"
          />
        </div>
      </section>

      {/* Founder Section */}
      <section className="flex flex-col md:flex-row items-center gap-10">
        {/* Images */}
        <div className="flex flex-row items-center md:items-start md:flex-1 gap-6">
          <div className="w-64 md:w-72 lg:w-80 relative">
            <Image
              src="/images/jess.jpeg"
              alt="Jessica Miranda - Founder"
              width={400}
              height={600}
              className="rounded-2xl shadow-lg"
            />
          </div>
          <div className="w-64 md:w-72 lg:w-80 relative">
            <Image
              src="/images/je.jpeg"
              alt="Jessica Miranda - Founder"
              width={400}
              height={600}
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* Text */}
        <div className="md:flex-1 space-y-4">
          <p className="text-neutral-700">
            My name is <strong>Jessica Miranda</strong>, and I am the founder and owner of Victoria Beauty and Aesthetics, 
            a space created from a deep love for beauty and a genuine desire to help people feel confident and radiant. 
            Seven years ago, I began this journey driven by a strong passion for aesthetics and the art of enhancing each person’s natural beauty.
          </p>
          <p className="text-neutral-700">
            Over the years, Victoria Beauty and Aesthetics has grown into a trusted name thanks to consistency, commitment, and the love I put into every detail. 
            One of my greatest aspirations is to educate and train others in the beauty and aesthetics industry, sharing my knowledge, experience, and techniques through professional courses.
          </p>
          <p className="text-neutral-700 italic">
            ✨ Beauty is my passion, and sharing it with others is my purpose. ✨
          </p>
        </div>
      </section>

      {/* Closing Note */}
      <section className="text-center space-y-4">
        <p className="text-neutral-600 max-w-2xl mx-auto">
          Conveniently located and proudly local, we’re honoured to serve you. 
          Thank you for being part of our beauty journey. Your trust inspires us to shine even brighter.
        </p>
        <Link
          href="/services"
          className="inline-block px-8 py-4 bg-pink-500 text-white font-semibold rounded-lg hover:bg-pink-600 transition"
        >
          Book Now
        </Link>
      </section>
    </main>
  );
}
