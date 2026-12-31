import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLink } from "@/components/shop/ArrowLink";
import { ProductCard } from "@/components/shop/ProductCard";
import { journalPosts, parsleyProducts, radianceProducts } from "@/data/catalog";
import { cn } from "@/lib/utils";

const filters = [
  "Shop All",
  "Cleanse",
  "Exfoliate",
  "Treat & Masque",
  "Tone",
  "Hydrate",
  "Eyes & Lips",
  "Sun Care",
  "Shave",
];

const products = [
  ...parsleyProducts,
  ...radianceProducts,
  {
    id: "ultra-hydration-serum",
    name: "Ultra Hydration Serum",
    description: "Moisturising power serum",
    size: "30 ml",
    price: 75,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/7a732e3065139b85a648bd4f3c9f3828e155d207?width=664",
    badge: "Bestseller",
  },
  {
    id: "cleansing-oil",
    name: "Cleansing Oil",
    description: "Liberates the skin of grime and make up",
    size: "60 ml",
    price: 45,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/6567872a4a4fcd7bb7f8e9735bf5af492182b9dc?width=664",
  },
  {
    id: "intense-energizing-serum",
    name: "Intense Energizing Serum",
    description: "Power serum for tired and pale skin",
    size: "60 ml",
    price: 80,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/47ce05388adccb73dc8af42fb5187cb88d0c4937?width=664",
  },
  {
    id: "extra-sensitive-calming-serum",
    name: "Extra Sensitive Calming Serum",
    description: "Soothing and balancing serum",
    size: "60 ml",
    price: 80,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/209327fc592a0f27f67f0920196b22e0fe950472?width=664",
  },
];

const categoryProducts: Record<string, string[]> = {
  Cleanse: ["micellar-cleansing-water", "cleansing-oil"],
  Exfoliate: ["sublime-night-masque"],
  "Treat & Masque": ["sublime-night-masque", "lucent-facial-concentrate", "intense-energizing-serum"],
  Tone: ["gentle-balancing-toner"],
  Hydrate: ["ultra-hydration-serum", "extra-sensitive-calming-serum", "essential-kit"],
  "Eyes & Lips": ["lucent-facial-concentrate"],
  "Sun Care": ["cellular-protection-hand-cream"],
  Shave: ["cellular-protection-hand-cream"],
};

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState(() => {
    const category = searchParams.get("category");
    return category && filters.includes(category) ? category : "Shop All";
  });

  const visibleProducts = useMemo(() => {
    if (activeFilter === "Shop All") return products;
    const ids = categoryProducts[activeFilter] ?? [];
    return products.filter((product) => ids.includes(product.id));
  }, [activeFilter]);

  const selectFilter = (filter: string) => {
    setActiveFilter(filter);
    setSearchParams(filter === "Shop All" ? {} : { category: filter }, { replace: true });
  };

  return (
    <>
      <section className="relative flex min-h-[250px] items-center overflow-hidden bg-sand-200 text-white sm:min-h-[325px] lg:min-h-[375px]">
        <img
          src="/images/shop-banner.jpg"
          alt="Golden facial oil above sunlit skin"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
        <div className="relative max-w-[430px] px-6 py-10 sm:px-10 lg:px-20">
          <h1 className="font-display text-3xl">Skin Care</h1>
          <p className="mt-3 text-sm leading-[1.7]">
            The skin is constantly changing, influenced by the environment, lifestyle, and diet. Our range is crafted with this in consideration, addressing various preferences and needs to help you achieve optimal skin health.
          </p>
        </div>
      </section>

      <nav aria-label="Skin care categories" className="border-b border-sand-300 bg-sand-200">
        <ul className="flex gap-5 overflow-x-auto px-4 [scrollbar-width:none] sm:px-8 lg:gap-8 [&::-webkit-scrollbar]:hidden">
          {filters.map((filter) => (
            <li key={filter} className="shrink-0">
              <button
                type="button"
                onClick={() => selectFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={cn(
                  "relative py-5 text-sm after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-foreground after:opacity-0",
                  activeFilter === filter && "after:opacity-100",
                )}
              >
                {filter}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <section className="space-y-10 px-4 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div>
          <p>Revered Formulations</p>
          <h2 className="mt-1 font-display text-3xl">Essentials For Every Skincare</h2>
        </div>

        {visibleProducts.length ? (
          <div className={cn(
            "grid gap-x-[3px] gap-y-12",
            visibleProducts.length === 1
              ? "mx-auto w-full max-w-[332px] grid-cols-1"
              : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
          )}>
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-base">There are no products in this category yet.</p>
        )}
      </section>

      <section className="flex flex-col gap-8 px-4 py-16 sm:px-8 lg:py-[100px]">
        <div>
          <p>Insights into Health and Well-being</p>
          <h2 className="mt-1 font-display text-3xl">Our Journal</h2>
        </div>
        <div className="grid grid-cols-1 gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {journalPosts.map((post) => (
            <article key={post.id} className="flex flex-col items-start gap-5">
              <Link to={`/journal/${post.id}`} className="w-full">
                <img src={post.image} alt="" loading="lazy" className="aspect-[1.2] w-full object-cover" />
              </Link>
              <div className="space-y-1.5">
                <p className="text-[13px] uppercase tracking-[0.02em] text-sand-400">{post.category}</p>
                <h3 className="font-bold">{post.title}</h3>
              </div>
              <ArrowLink to={`/journal/${post.id}`}>Read More</ArrowLink>
            </article>
          ))}
        </div>
        <ArrowLink to="/journal" className="self-start">All Blog Posts</ArrowLink>
      </section>
    </>
  );
}
