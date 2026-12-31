import { Link } from "react-router-dom";
import { ArrowLink } from "@/components/shop/ArrowLink";
import { SectionHeading } from "@/components/shop/SectionHeading";
import { heroImage, journalPosts } from "@/data/catalog";

const feature = {
  category: "Knowledge Treasures",
  title: "Mastering The Art Of Well Aging",
  image: journalPosts[3].image,
  copy: "Our line features meticulous skin, hair, and body care formulations, crafted with both efficacy and sensory delight in focus. We are dedicated to creating top-quality skin, hair, and body care products. We extensively research plant-based and lab-made ingredients, selecting only those with proven safety and effectiveness.",
};

function JournalGrid({ items = journalPosts }: { items?: typeof journalPosts }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((post) => (
        <article key={post.id} className="flex flex-col items-start gap-4">
          <Link to={`/journal/${post.id}`} className="w-full">
            <img src={post.image} alt="" loading="lazy" className="aspect-square w-full object-cover" />
          </Link>
          <div className="space-y-1.5">
            <p className="text-[13px] uppercase tracking-[0.02em] text-[#737268]">{post.category}</p>
            <h2 className="font-bold">{post.title}</h2>
          </div>
          <ArrowLink to={`/journal/${post.id}`}>Read More</ArrowLink>
        </article>
      ))}
    </div>
  );
}

export default function Journal() {
  return (
    <>
      <section className="relative flex min-h-[290px] items-center overflow-hidden text-white sm:min-h-[370px]">
        <img src={heroImage} alt="Botanical skincare" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-white/35" />
        <div className="relative ml-auto max-w-[460px] px-6 py-12 text-foreground sm:px-10 lg:mr-[8%]">
          <h1 className="font-display text-3xl">Skin Care</h1>
          <p className="mt-3 text-base">The skin is constantly changing, influenced by the environment, lifestyle, and diet. Our range is crafted with this in consideration, addressing various preferences and needs to help you achieve optimal skin health.</p>
        </div>
      </section>

      <section className="space-y-8 px-4 py-12 sm:px-8 lg:px-8 lg:py-16">
        <SectionHeading eyebrow="Insights into Health and Well-being" title="Our Journal" />
        <JournalGrid />
      </section>

      <section className="grid items-center gap-8 px-4 py-12 sm:px-8 md:grid-cols-2 lg:px-20 lg:py-16">
        <img src={journalPosts[1].image} alt="A daily skincare ritual" loading="lazy" className="aspect-[1.25] w-full object-cover" />
        <div className="space-y-4">
          <p className="text-[13px] uppercase tracking-[0.02em] text-[#737268]">{feature.category}</p>
          <h2 className="font-display text-3xl">{feature.title}</h2>
          <p className="text-base leading-7">{feature.copy}</p>
          <p className="text-base leading-7">We are dedicated to creating top-quality skin, hair, and body care products. We extensively research plant-based and lab-made ingredients, selecting only those with proven safety and effectiveness.</p>
          <ArrowLink to={`/journal/${journalPosts[3].id}`}>Read More</ArrowLink>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-8 lg:px-8">
        <JournalGrid />
      </section>
      <section className="grid items-center gap-8 px-4 py-12 sm:px-8 md:grid-cols-2 lg:px-20 lg:py-16">
        <img src={journalPosts[0].image} alt="A quiet self-care moment" loading="lazy" className="aspect-[1.25] w-full object-cover" />
        <div className="space-y-4">
          <p className="text-[13px] uppercase tracking-[0.02em] text-[#737268]">{feature.category}</p>
          <h2 className="font-display text-3xl">{feature.title}</h2>
          <p className="text-base leading-7">{feature.copy}</p>
          <ArrowLink to={`/journal/${journalPosts[3].id}`}>Read More</ArrowLink>
        </div>
      </section>
    </>
  );
}
