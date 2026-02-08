import Link from "next/link";
import salonServices from "../../data/services";

export default function ServicesPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20 space-y-16">
      <h1 className="text-4xl font-bold text-neutral-900 text-center mb-6">
        Services
      </h1>
      <p className="text-neutral-600 text-center max-w-2xl mx-auto">
        Discover our range of professional beauty and aesthetic treatments. Click “Book Now” to schedule your appointment instantly.
      </p>

      {salonServices.map((category, idx) => (
        <section key={idx} className="space-y-6">
          <h2 className="text-3xl font-semibold text-pink-600">{category.category}</h2>
          {category.note && <p className="text-neutral-500 italic">{category.note}</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {category.items.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-1">{item.title}</h3>
                  <p className="text-neutral-500 text-sm mb-2">{item.duration}</p>
                  <p className="text-neutral-700 text-sm mb-4">{item.description}</p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-bold text-pink-600 text-lg">{item.price}</span>
                  <Link
                    href="https://www.fresha.com/a/victoria-beauty-and-aesthetics-london-uk-214-coldharbour-lane-sw9-8sa-cmoxtrbx/booking?allOffer=true&cartId=00c30982-e2e0-4d45-a6fd-d8f43172c947"
                    target="_blank"
                    className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-full font-semibold text-sm transition"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
