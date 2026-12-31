import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useShop } from "@/context/shop";
import type { Product } from "@/data/catalog";
import { cn } from "@/lib/utils";
import { HeartIcon } from "./icons";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, saved, toggleSaved } = useShop();
  const isSaved = saved.includes(product.id);
  const url = `/shop/${product.id}`;

  return (
    <article className="group flex h-full flex-col text-center transition-colors focus-within:bg-sand-200 hover:bg-sand-200">
      <div className="relative">
        <Link to={url} tabIndex={-1} aria-hidden="true">
          <img src={product.image} alt="" loading="lazy" className="h-72 w-full object-contain mix-blend-multiply" />
        </Link>
        {product.badge && (
          <span className="pointer-events-none absolute right-5 top-4 text-[13px] uppercase">{product.badge}</span>
        )}
        <button
          type="button"
          onClick={() => toggleSaved(product.id)}
          aria-pressed={isSaved}
          aria-label={`Save ${product.name}`}
          className="absolute bottom-3 right-3 p-2"
        >
          <HeartIcon className={cn(isSaved && "[&_path]:fill-current")} />
        </button>
      </div>
      <div className="mt-10 space-y-1.5 px-2">
        <h3 className="font-bold tracking-[-0.02em]">
          <Link to={url}>{product.name}</Link>
        </h3>
        <p>{product.description}</p>
      </div>
      <div className="my-10 space-y-3.5">
        <p>{product.size}</p>
        <p>${product.price}</p>
      </div>
      <Button
        size="cta"
        className="mt-auto w-full border border-primary lg:opacity-0 lg:group-focus-within:opacity-100 lg:group-hover:opacity-100"
        onClick={() => {
          addToCart(product);
          toast(`${product.name} added to your cart`);
        }}
      >
        Add to your cart
      </Button>
    </article>
  );
}
