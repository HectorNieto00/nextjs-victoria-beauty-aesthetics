import Link from "next/link";
import products from "../../data/products";

export default function ProductsPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-semibold mb-6 text-center text-pink-600">
        Products
      </h1>
      <p className="text-neutral-600 text-center max-w-2xl mx-auto mb-12">
        Explore our collection of beauty and aesthetic products, carefully curated to enhance your daily routine.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between hover:shadow-2xl transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-48 object-contain mb-4 rounded-xl"
            />
            <div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                {product.title}
              </h3>
              <p className="text-neutral-500 text-sm mb-4">{product.description}</p>
            </div>
            <div className="flex items-center justify-between mt-auto">
              <span className="font-bold text-pink-600 text-lg">{product.price}</span>
              <Link
                href="https://www.fresha.com/store/victoria-beauty-aesthetics-store-tsmaoq36?utm_medium=link&utm_campaign=link%2Bbuilder"
                target="_blank"
                className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-full font-semibold text-sm transition"
              >
                Buy Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
