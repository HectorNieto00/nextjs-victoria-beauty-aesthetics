import Hero from "@/components/Hero";
import Service from "@/components/Service";
import Product from "@/components/Product";
import Academy from "@/components/Academy";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Service />
      <Product />
      <Academy />
    </main>
  );
}