import { ArrowLink } from "@/components/shop/ArrowLink";
import { SectionHeading } from "@/components/shop/SectionHeading";
import { bodyCareImage, heroImage, journalPosts, solutionsImage } from "@/data/catalog";

export default function About() {
  return (
    <>
      <section className="grid items-center gap-8 px-4 py-12 sm:px-8 md:grid-cols-2 lg:gap-14 lg:px-20 lg:py-16">
        <img src={journalPosts[3].image} alt="Natural skin texture" className="h-[360px] w-full object-cover sm:h-[430px]" />
        <div className="max-w-[470px] space-y-5">
          <SectionHeading eyebrow="" title="Our Story" />
          <p className="text-base">Our line features meticulous skin, hair, and body care formulations, crafted with both efficacy and sensory delight in focus.</p>
          <p className="text-base">We are dedicated to creating top-quality skin, hair, and body care products. We extensively research plant-based and lab-made ingredients, selecting only those with proven safety and effectiveness. At our distinctive stores, knowledgeable consultants are eager to introduce you to the Aesop range and assist with your choices.</p>
          <ArrowLink to="/info/our-approach" variant="outline">Our approach to products</ArrowLink>
        </div>
      </section>

      <section className="grid items-center gap-10 px-4 py-16 sm:px-8 md:grid-cols-[0.7fr_1.3fr] lg:px-20 lg:py-20">
        <div className="max-w-[340px] space-y-6">
          <h2 className="font-display text-3xl">Countless solutions have been discovered in nature. We simply need to observe and tap into its inherent brilliance.</h2>
          <ArrowLink to="/shop" variant="outline">Discover Products</ArrowLink>
        </div>
        <img src={heroImage} alt="A drop of botanical oil" loading="lazy" className="h-[320px] w-full object-cover sm:h-[460px]" />
      </section>

      <section className="px-4 py-8 sm:px-8 lg:px-20 lg:py-12">
        <img src={bodyCareImage} alt="A gentle body-care ritual" loading="lazy" className="h-[280px] w-full object-cover sm:h-[440px]" />
      </section>

      <section className="bg-sand-300 px-6 py-20 text-center lg:py-28">
        <p className="mx-auto max-w-[650px] font-display text-3xl">Our formulations are rooted in nature’s most valuable raw materials, enhanced with modern technologies to ensure optimal results for your skin.</p>
        <p className="mt-3 text-[13px] tracking-[0.08em]">THE FUTURE OF NATURAL SKINCARE</p>
      </section>

      <section className="grid md:grid-cols-2">
        <article className="relative flex min-h-[440px] items-end overflow-hidden p-8 text-white sm:p-12">
          <img src={journalPosts[2].image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative max-w-[420px] space-y-4">
            <p>Our Credo</p>
            <h2 className="font-display text-3xl">Quality &amp; Efficacy</h2>
            <p className="text-base">Of those serious about skin health, trust someone dedicated since 1986. With over 35 years of crafting certified natural cosmetics, we leverage extensive experience. Our mission is to create products beneficial for both body and planet.</p>
            <ArrowLink to="/shop" variant="inverse">Our Best Sellers</ArrowLink>
          </div>
        </article>
        <article className="relative flex min-h-[440px] items-end overflow-hidden p-8 text-white sm:p-12">
          <img src={solutionsImage} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative max-w-[420px] space-y-4">
            <p>Modern Science. Your Skin’s Perfection</p>
            <h2 className="font-display text-3xl">High tech Natural Skin Care</h2>
            <p className="text-base">We build our formulas on nature’s most precious raw materials, refined with modern technologies to guarantee the best results for your skin.</p>
            <ArrowLink to="/shop" variant="inverse">Discover More</ArrowLink>
          </div>
        </article>
      </section>
    </>
  );
}
