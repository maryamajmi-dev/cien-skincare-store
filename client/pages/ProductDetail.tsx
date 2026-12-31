import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLink } from "@/components/shop/ArrowLink";
import { Carousel } from "@/components/shop/Carousel";
import { ProductCard } from "@/components/shop/ProductCard";
import { useShop } from "@/context/shop";
import { allProducts, parsleyProducts, radianceProducts } from "@/data/catalog";
import { Button } from "@/components/ui/button";
import { HeartIcon } from "@/components/shop/icons";
import { cn } from "@/lib/utils";

const tonerDetails = [
  { title: "Benefits", text: "Pure Micellar Cleansing Water: All-in-one, no-rinse cleanser, cleansing and toning. Ideal for normal, mature, dry and sensitive skin types. Suitable for the delicate eye area. Cleanses particularly gently, ideal also for sensitive skin. Has a toning and moisturising effect. Ideal for quiet and deep cleansing of skin." },
  { title: "How to use", text: "Apply to a cotton pad and gently sweep over the face, neck and décolletage. Use morning and evening before your moisturiser." },
  { title: "Ingredients", text: "Witch Hazel, Aloe Vera, Niacinamide, botanical extracts and naturally derived moisturising ingredients." },
];

const reviews = [
  { date: "25 MAY 2024", text: "Great starter kit. The eye cream in particular is great. Absorbs quickly and leaves a nourishing feeling without being too dense." },
  { date: "5 SEPTEMBER 2023", text: "I like the texture, the smell, everything! Great!" },
  { date: "7 AUGUST 2023", text: "Perfect sun cream. Perfect for combination skin because it is not greasy and, unlike usual sunscreens, does not leave a white patina and is not heavy on the face." },
];

export default function ProductDetail() {
  const { id } = useParams();
  const product = allProducts.find((item) => item.id === id) ?? parsleyProducts[2];
  const isToner = product.id === "gentle-balancing-toner";
  const { addToCart, saved, toggleSaved } = useShop();
  const isSaved = saved.includes(product.id);
  const [openDetail, setOpenDetail] = useState(isToner ? "Benefits" : "About this product");
  const detailSections = isToner ? tonerDetails : [{ title: "About this product", text: product.description }, { title: "Size", text: product.size }];
  const suggested = [...radianceProducts, ...parsleyProducts].filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <>
      <section className="grid lg:min-h-[650px] lg:grid-cols-[minmax(0,1.5fr)_minmax(360px,0.85fr)]">
        <div className="flex min-h-[390px] items-center justify-center bg-sand-200 p-8 sm:min-h-[540px] lg:min-h-[650px] lg:p-14">
          <img src={product.image} alt={product.name} className="max-h-[500px] w-full object-contain mix-blend-multiply" />
        </div>
        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-5 flex gap-2 text-[13px]">
            <Link to="/shop" className="hover:underline">Skin Care</Link><span aria-hidden="true">›</span><span>{isToner ? "Toner" : "Face care"}</span>
          </nav>
          <h1 className="font-display text-3xl">{product.name}</h1>
          <p className="mt-4 text-base">{isToner ? "This light, balancing face toner with witch hazel and nourishing acacia ingredients refreshes and tones the skin and optimally prepares it for further care. Ideal for dry, normal, sensitive, or mature skin." : product.description}</p>
          <p className="mt-5 text-base">${product.price}</p>
          <Button size="cta" className="mt-5 w-full" onClick={() => { addToCart(product); toast(`${product.name} added to your cart`); }}>Add to your cart</Button>
          <button type="button" onClick={() => toggleSaved(product.id)} aria-pressed={isSaved} className="mt-4 flex items-center gap-2 self-start py-2">
            <HeartIcon className={cn(isSaved && "[&_path]:fill-current")} /> Save to cabinet
          </button>
          <div className="mt-2 divide-y divide-sand-300 border-y border-sand-300">
            {(isToner ? [
              ["Suited to", "Combination skin"],
              ["Skin feel", "Soothing, balanced, refreshed"],
              ["Key ingredients", "Witch Hazel, Acacia Dealbata, Niacinamide"],
            ] : [["Size", product.size]]).map(([label, value]) => (
              <div key={label} className="py-3">
                <h2 className="font-bold">{label}</h2><p className="mt-1">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isToner && <section className="bg-sand-200 px-4 py-16 text-center sm:px-8 lg:py-20">
        <p>Skin Routine</p>
        <h2 className="mt-1 font-display text-3xl">Gentle Care For Delicate Skin</h2>
        <div className="mx-auto mt-8 grid max-w-[520px] grid-cols-3 items-center gap-3">
          {["Cleansing", "Toner", "Cream"].map((step, i) => (
            <div key={step} className="flex items-center justify-center gap-3">
              <Link to={i === 1 ? `/shop/${product.id}` : "/shop"} className="flex min-h-[116px] w-full flex-col items-center justify-center gap-2 bg-white p-3 hover:bg-sand-300">
                <span className="flex size-6 items-center justify-center rounded-full bg-foreground text-xs text-white">{i + 1}</span>
                <span>{step}</span>
              </Link>
              {i < 2 && <span aria-hidden="true">+</span>}
            </div>
          ))}
        </div>
      </section>}

      <section className="grid lg:grid-cols-2">
        <div className="divide-y divide-sand-400 bg-sand-200 px-6 py-10 sm:px-10 lg:px-20 lg:py-16">
          {detailSections.map((item) => (
            <div key={item.title} className="border-t border-sand-400 first:border-t-0">
              <button type="button" aria-expanded={openDetail === item.title} onClick={() => setOpenDetail(openDetail === item.title ? "" : item.title)} className="flex w-full items-center justify-between py-5 text-left font-bold">
                {item.title}<span className="text-xl font-normal">{openDetail === item.title ? "−" : "+"}</span>
              </button>
              {openDetail === item.title && <p className="max-w-xl pb-6 leading-7">{item.text}</p>}
            </div>
          ))}
        </div>
        <div className="min-h-[300px] overflow-hidden bg-sand-200">
          <img src={product.image} alt="" loading="lazy" className="size-full min-h-[300px] object-cover opacity-75" />
        </div>
      </section>

      {isToner && <section className="grid gap-8 px-4 py-16 sm:px-8 lg:grid-cols-[300px_1fr] lg:px-20 lg:py-20">
        <div>
          <p>Reviews</p>
          <h2 className="mt-2 font-display text-3xl">5/5 <span className="text-xl tracking-[0.12em]">★★★★★</span></h2>
          <p className="mt-3">This product has been reviewed by 12 customers.</p>
          <Button variant="outline" size="cta" className="mt-6" onClick={() => toast("Thank you for sharing your review")}>Write a review</Button>
        </div>
        <div className="divide-y divide-sand-300">
          {reviews.map((review) => (
            <article key={review.date} className="py-5 first:pt-0">
              <p className="tracking-[0.12em]">★★★★★</p><p className="mt-1 text-[11px]">{review.date}</p><p className="mt-3 leading-7">{review.text}</p>
            </article>
          ))}
          <button type="button" className="py-4 hover:underline">Show More →</button>
        </div>
      </section>}

      <section className="flex flex-col gap-8 px-4 py-16 sm:px-8 lg:px-8 lg:py-20">
        <div><p>Suggested</p><h2 className="mt-1 font-display text-3xl">Combine With...</h2><p className="mt-2">You might also like the following products</p></div>
        <Carousel label="Suggested products">{suggested.map((item) => <ProductCard key={item.id} product={item} />)}</Carousel>
        <ArrowLink to="/shop" className="self-start">All Products</ArrowLink>
      </section>
    </>
  );
}
