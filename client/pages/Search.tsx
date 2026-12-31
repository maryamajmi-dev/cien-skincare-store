import { useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { X } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import { allProducts, parsleyProducts } from "@/data/catalog";

const suggestions = ["Cleanser", "Hydrators", "Parsley seed"];
const related: Record<string, string[]> = {
  skin: ["Skin Care Gift", "Skin Care", "Body & Hand Care", "Classic Skin Care Kit"],
  oil: ["Face Oil", "Brass Oil Burner", "Shine Hair Oil"],
};

export default function Search() {
  const [params, setParams] = useSearchParams();
  const initial = params.get("q") ?? "";
  const [query, setQuery] = useState(initial);
  const [submitted, setSubmitted] = useState(initial.length > 0);
  const normalized = initial.trim().toLowerCase();
  const matched = useMemo(
    () => normalized === "skin"
      ? parsleyProducts
      : allProducts.filter((product) => `${product.name} ${product.description}`.toLowerCase().includes(normalized)),
    [normalized],
  );
  const recommendations = related[normalized] ?? [];
  const noResults = submitted && matched.length === 0;

  const search = (event?: FormEvent) => {
    event?.preventDefault();
    setParams(query.trim() ? { q: query.trim() } : {});
    setSubmitted(Boolean(query.trim()));
  };

  const choose = (value: string) => {
    setQuery(value);
    setParams({ q: value });
    setSubmitted(true);
  };

  return (
    <main className="grid min-h-[calc(100vh-80px)] lg:grid-cols-[327px_1fr]">
      <aside className="border-b border-sand-300 px-6 py-8 lg:border-b-0 lg:border-r lg:px-10">
        <form onSubmit={search} className="flex border-b border-foreground">
          <label htmlFor="site-search" className="sr-only">Search products</label>
          <input id="site-search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="h-[52px] min-w-0 flex-1 bg-transparent text-xl outline-none placeholder:text-sand-400" />
          <button type="submit" aria-label="Submit search" className="px-2 text-xl">→</button>
        </form>

        {!submitted ? (
          <div className="mt-8">
            <p className="text-muted-foreground">Suggested</p>
            <ul className="mt-3 space-y-2">{suggestions.map((item) => <li key={item}><button type="button" onClick={() => choose(item)} className="text-xl text-muted-foreground hover:text-foreground">{item}</button></li>)}</ul>
          </div>
        ) : recommendations.length ? (
          <div className="mt-8">
            <p className="text-muted-foreground">Did you mean</p>
            <ul className="mt-3 space-y-2">{recommendations.map((item) => <li key={item}><button type="button" onClick={() => choose(item)} className="text-xl text-muted-foreground hover:text-foreground">{item}</button></li>)}</ul>
          </div>
        ) : null}
      </aside>

      <section className="relative min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
        <Link to="/" aria-label="Close search" className="absolute right-5 top-5 p-2 sm:right-8 sm:top-8"><X size={20} strokeWidth={1.25} /></Link>
        {submitted && matched.length > 0 ? (
          <>
            <p className="mb-8 text-base">Results for “{initial}”</p>
            <div className="grid grid-cols-2 gap-x-[3px] gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
              {matched.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          </>
        ) : noResults ? (
          <p className="max-w-[440px] pt-16 font-display text-2xl leading-relaxed">Unfortunately, we could not find any results for your search.</p>
        ) : null}
        {submitted && <Button asChild variant="outline" size="cta" className="mt-10"><Link to="/shop">Shop all products</Link></Button>}
      </section>
    </main>
  );
}
