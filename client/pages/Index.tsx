import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLink } from "@/components/shop/ArrowLink";
import { Carousel } from "@/components/shop/Carousel";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionHeading } from "@/components/shop/SectionHeading";
import { HeartIcon } from "@/components/shop/icons";
import { useShop } from "@/context/shop";
import { bodyCareImage, heroImage, journalPosts, parsleyProducts, radianceProducts, solutionsImage, type Product } from "@/data/catalog";
import { cn } from "@/lib/utils";

const heroSlides = [heroImage, solutionsImage, bodyCareImage];

const userVoiceImages = [
  {
    src: "https://images.pexels.com/photos/16441669/pexels-photo-16441669.jpeg",
    alt: "Woman holding a jar of moisturizer during her skincare routine",
  },
  {
    src: "https://images.pexels.com/photos/13139108/pexels-photo-13139108.jpeg",
    alt: "Hand holding a skincare serum bottle with a dropper",
  },
  {
    src: "https://images.pexels.com/photos/7019477/pexels-photo-7019477.jpeg",
    alt: "Woman applying a facial treatment at home",
  },
  {
    src: "https://images.pexels.com/photos/4841273/pexels-photo-4841273.jpeg",
    alt: "Skincare products arranged with natural stones",
  },
  {
    src: "https://images.pexels.com/photos/16069404/pexels-photo-16069404.jpeg",
    alt: "Sunlight falling across a woman's face",
  },
  {
    src: "https://images.pexels.com/photos/4841464/pexels-photo-4841464.jpeg",
    alt: "Hand holding a jar of face cream",
  },
];

interface ProductSectionProps {
  eyebrow: string;
  title: string;
  intro: string;
  introWidth: string;
  products: Product[];
}

function ProductSection({ eyebrow, title, intro, introWidth, products }: ProductSectionProps) {
  return (
    <section className="flex flex-col gap-8 px-4 py-16 sm:px-8 lg:py-[100px]">
      <div className={cn("space-y-5", introWidth)}>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <p className="text-base">{intro}</p>
      </div>
      <Carousel label={title}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </Carousel>
      <ArrowLink to="/shop" className="self-center sm:self-start">All Products</ArrowLink>
    </section>
  );
}

export default function Index() {
  const { saved, toggleSaved } = useShop();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <section className="relative flex min-h-[640px] flex-col items-center gap-10 overflow-hidden py-5 text-white lg:min-h-[740px]">
        {heroSlides.map((image, index) => (
          <img
            key={image}
            src={image}
            alt=""
            aria-hidden="true"
            className={cn(
              "absolute inset-0 size-full object-cover object-[62%_bottom] transition-opacity duration-700 motion-reduce:transition-none lg:object-center",
              activeSlide === index ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-black/50 via-black/25 to-transparent lg:hidden" />
        <div className="relative flex flex-1 flex-col items-start gap-[30px] self-stretch px-6 py-8 sm:px-[60px] lg:justify-center">
          <div className="max-w-[395px] space-y-[15px]">
            <p>Treat Your Body Like Your Face</p>
            <h1 className="text-3xl">Highly Effective Body Care</h1>
            <p className="text-base">A combination of nature and advanced technology. Vegan, natural, skin-friendly and rich in effective biotechnological ingredients.</p>
          </div>
          <ArrowLink to="/shop" variant="inverse">Discover More</ArrowLink>
        </div>
        <div className="relative flex w-[158px] gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show hero slide ${index + 1}`}
              aria-pressed={activeSlide === index}
              onClick={() => setActiveSlide(index)}
              className={cn(
                "h-2 flex-1 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
                activeSlide === index ? "bg-white" : "bg-white/50",
              )}
            />
          ))}
        </div>
      </section>

      <section className="grid items-center gap-10 px-4 py-16 sm:px-8 md:grid-cols-2 lg:gap-[116px] lg:px-20 lg:py-[150px]">
        <img src={solutionsImage} alt="CEIN. serum in a sunlit stone niche" loading="lazy" className="h-[360px] w-full object-cover sm:h-[530px]" />
        <div className="flex flex-col items-start gap-[53px]">
          <div className="space-y-5">
            <SectionHeading eyebrow="Skin Care" title="Potent Solutions for Demanding Skin" />
            <p className="text-base">Discover products tailored for mature skin and urban lifestyles, offering daily hydration and the added advantage of powerful vitamins and antioxidants.</p>
          </div>
          <ArrowLink to="/shop" variant="outline" className="w-[207px]">Ream More</ArrowLink>
        </div>
      </section>

      <ProductSection
        eyebrow="Parsley Seed Skin Care"
        title="Supreme Skin Fortification"
        intro="Discover our potent antioxidant-rich Parsley Seed Skin Care, perfect for all skin types."
        introWidth="max-w-[739px]"
        products={parsleyProducts}
      />

      <section className="relative flex min-h-[574px] items-center overflow-hidden py-5 text-white lg:px-[60px]">
        <img src={bodyCareImage} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-black/30 lg:hidden" />
        <div className="relative flex w-full max-w-[638px] flex-col items-start gap-[30px] p-6 sm:p-8">
          <div className="space-y-[15px]">
            <p>Revitalize Your Body</p>
            <h2 className="text-3xl">Effective Ingredients for Visible Results</h2>
            <p className="text-base">
              Our body products are rich in highly effective ingredients, achieve visible results, firm the skin and leave it feeling soft and supple.
              <br />
              Fine textures that are quickly absorbed, non-greasy and in no way inferior to facial care. It’s time to give our body the same attention as our face.
            </p>
          </div>
          <ArrowLink to="/shop" variant="inverse">Discover More</ArrowLink>
        </div>
      </section>

      <ProductSection
        eyebrow="Pure Radiance"
        title="Natural Face Care for Visible Transformation"
        intro="Our natural face care is based on pure ingredients and biotechnological plant power, designed to transform your skin and provide visible results —naturally."
        introWidth="max-w-[651px]"
        products={radianceProducts}
      />

      <section className="flex flex-col items-center gap-[5px] bg-sand-300 px-6 py-20 text-center sm:px-10 lg:py-[150px]">
        <p className="max-w-[650px] font-display text-3xl">Countless answers lie within nature's genius, awaiting our exploration and engagement.</p>
        <p>THE FUTURE OF NATURAL SKINCARE</p>
      </section>

      <section className="flex flex-col items-center gap-10 bg-sand-200 px-4 py-20">
        <h2 className="font-display text-3xl">User Voice</h2>
        <div className="grid w-full max-w-[774px] grid-cols-2 gap-3 sm:grid-cols-3">
          {userVoiceImages.map(({ src, alt }) => (
            <img
              key={src}
              src={src}
              alt={alt}
              loading="lazy"
              className="aspect-square w-full object-cover sm:aspect-auto sm:h-[250px]"
            />
          ))}
        </div>
        <ArrowLink to="/info/user-voice" variant="outline" className="w-[207px]">More</ArrowLink>
      </section>

      <section className="flex flex-col gap-8 px-4 py-16 sm:px-8 lg:py-[100px]">
        <SectionHeading eyebrow="Insights into Health and Well-being" title="Our Journal" />
        <Carousel label="Our Journal">
          {journalPosts.map((post) => (
            <article key={post.id} className="flex flex-col items-start gap-10">
              <div className="relative w-full">
                <Link to={`/journal/${post.id}`} tabIndex={-1} aria-hidden="true">
                  <img src={post.image} alt="" loading="lazy" className="h-72 w-full object-cover" />
                </Link>
                {post.id === "art-of-well-aging" && (
                  <button type="button" onClick={() => toggleSaved(post.id)} aria-pressed={saved.includes(post.id)} aria-label={`Save ${post.title}`} className="absolute bottom-3 right-3 p-2">
                    <HeartIcon className={cn(saved.includes(post.id) && "[&_path]:fill-current")} />
                  </button>
                )}
              </div>
              <div className="space-y-1.5">
                <p className="text-[13px] uppercase tracking-[0.02em] text-[#737268]">{post.category}</p>
                <h3 className="font-bold tracking-[-0.02em]">{post.title}</h3>
              </div>
              <ArrowLink to={`/journal/${post.id}`}>Read More</ArrowLink>
            </article>
          ))}
        </Carousel>
        <ArrowLink to="/journal" className="self-center sm:self-start">All Blog Posts</ArrowLink>
      </section>
    </>
  );
}
