import { useLocation } from "react-router-dom";
import { ArrowLink } from "@/components/shop/ArrowLink";

const titles: Record<string, string> = {
  shop: "Shop",
  about: "About Us",
  journal: "Journal",
  stores: "Stores",
  search: "Search",
  account: "Account",
  wishlist: "Wishlist",
  faq: "Q&A",
};

export default function Placeholder() {
  const segments = useLocation().pathname.split("/").filter(Boolean);
  const title =
    (segments.length === 1 && titles[segments[0]]) ||
    segments[segments.length - 1]?.replace(/-/g, " ");

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-6 py-20 text-center">
      <h1 className="font-display text-3xl capitalize">{title}</h1>
      <p className="max-w-md text-base">This page hasn't been built yet. Keep prompting to fill in its contents.</p>
      <ArrowLink to="/" variant="outline">Back to home</ArrowLink>
    </section>
  );
}
