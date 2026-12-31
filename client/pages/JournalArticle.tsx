import { Link, useParams } from "react-router-dom";
import { ArrowLink } from "@/components/shop/ArrowLink";
import { journalPosts } from "@/data/catalog";

const articleCopy = [
  "Our skin is a remarkable living barrier. Understanding how it responds to its environment can help us make thoughtful choices about our daily care.",
  "Mineral sunscreens use zinc oxide or titanium dioxide to help protect the skin from ultraviolet light. Chemical sunscreens use organic filters that absorb UV radiation. Both approaches can play a role in a considered sun-care routine.",
  "The right choice depends on your skin, your routine and the conditions you spend time in. Choose a broad-spectrum formula that feels comfortable enough to apply generously and reapply throughout the day.",
];

export default function JournalArticle() {
  const { id } = useParams();
  const post = journalPosts.find((item) => item.id === id) ?? journalPosts[0];

  return (
    <article>
      <header className="mx-auto max-w-[780px] px-5 py-12 text-center sm:py-16 lg:py-20">
        <p className="text-[13px] uppercase tracking-[0.08em] text-[#737268]">{post.category}</p>
        <h1 className="mt-4 font-display text-3xl">{post.title}</h1>
        <p className="mt-4">A considered guide to skin, wellbeing and daily care.</p>
      </header>
      <div className="px-4 sm:px-8 lg:px-14">
        <img src={post.image} alt="" className="mx-auto max-h-[650px] w-full max-w-[1320px] object-cover" />
      </div>
      <div className="mx-auto max-w-[690px] px-5 py-12 sm:py-16">
        <p className="font-display text-2xl leading-relaxed">Healthy skin begins with understanding what it needs, and choosing care that supports it every day.</p>
        {articleCopy.map((paragraph) => <p key={paragraph} className="mt-7 text-base leading-8">{paragraph}</p>)}
        <div className="mt-10 border-y border-sand-300 py-6">
          <p className="text-[13px] uppercase tracking-[0.08em]">Explore more</p>
          <Link to="/shop" className="mt-2 inline-block font-display text-2xl hover:underline">Discover skin care</Link>
        </div>
      </div>
      <section className="bg-sand-200 px-5 py-12 text-center sm:py-16">
        <h2 className="font-display text-3xl">Continue exploring</h2>
        <div className="mx-auto mt-8 grid max-w-[1100px] grid-cols-2 gap-3 lg:grid-cols-4">
          {journalPosts.filter((item) => item.id !== post.id).slice(0, 4).map((item) => (
            <Link key={item.id} to={`/journal/${item.id}`} className="text-left">
              <img src={item.image} alt="" loading="lazy" className="aspect-square w-full object-cover" />
              <p className="mt-3 font-bold">{item.title}</p>
            </Link>
          ))}
        </div>
        <ArrowLink to="/journal" className="mt-8">All Blog Posts</ArrowLink>
      </section>
    </article>
  );
}
