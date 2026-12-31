import { ArrowLink } from "@/components/shop/ArrowLink";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-6 py-20 text-center">
      <h1 className="font-display text-3xl">Page not found</h1>
      <ArrowLink to="/" variant="outline">Back to home</ArrowLink>
    </section>
  );
}
