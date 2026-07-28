import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import ProductSection from "@/components/home/ProductSection";
import Benefits from "@/components/home/Benefits";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import InstagramSection from "@/components/home/InstagramSection";
import MapContact from "@/components/home/MapContact";
import Newsletter from "@/components/ui/Newsletter";
import { getBestSellers, getNewArrivals, getOnSaleProducts } from "@/lib/products";

export default function Home() {
  const bestSellers = getBestSellers();
  const newArrivals = getNewArrivals();
  const onSale = getOnSaleProducts();

  return (
    <>
      <Hero />
      <CategoryGrid />
      <ProductSection
        title="Mais Vendidos"
        subtitle="Os favoritos de quem já comprou com a gente"
        products={bestSellers}
      />
      <ProductSection
        title="Promoções"
        subtitle="Ofertas especiais por tempo limitado"
        products={onSale}
      />
      <Benefits />
      <ProductSection
        title="Novidades"
        subtitle="Acabaram de chegar no nosso catálogo"
        products={newArrivals}
      />
      <HowItWorks />
      <Testimonials />
      <InstagramSection />
      <div className="container-app pb-14">
        <Newsletter />
      </div>
      <MapContact />
    </>
  );
}
