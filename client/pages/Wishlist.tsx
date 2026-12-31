import { Link } from "react-router-dom";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionHeading } from "@/components/shop/SectionHeading";
import { Button } from "@/components/ui/button";
import { useShop } from "@/context/shop";
import { allProducts } from "@/data/catalog";

export default function Wishlist() {
  const { saved } = useShop();
  const products = allProducts.filter((item) => saved.includes(item.id));

  return (
    <main className="min-h-[60vh] px-4 py-12 sm:px-8 lg:px-10 lg:py-16">
      <SectionHeading eyebrow="Your cabinet" title="Saved Products" />
      {products.length ? (
        <div className="mt-10 grid grid-cols-2 gap-x-[3px] gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-5 py-20 text-center">
          <p className="text-base">Your cabinet is waiting for something special.</p>
          <Button asChild variant="outline" size="cta"><Link to="/shop">Discover skin care</Link></Button>
        </div>
      )}
    </main>
  );
}
