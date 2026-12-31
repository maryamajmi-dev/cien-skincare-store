import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLink } from "@/components/shop/ArrowLink";
import { cn } from "@/lib/utils";

const topics = ["Products and services", "Orders and shipping", "Payment and My Account", "Website assistance", "Sustainability"];
const questions: Record<string, { question: string; answer: string }[]> = {
  "Products and services": [
    { question: "Services", answer: "" },
  ],
  "Orders and shipping": [
    { question: "When will my order arrive?", answer: "Most orders are prepared within two business days. Tracking details are sent as soon as your parcel is on its way." },
    { question: "Is complimentary shipping available?", answer: "Complimentary shipping is available on orders over $400. Click and Collect is also available." },
  ],
  "Payment and My Account": [
    { question: "How can I create an account?", answer: "Choose Account in the site header, then select Create account to get started." },
    { question: "Which payment methods are accepted?", answer: "The available payment methods are presented securely during checkout." },
  ],
  "Website assistance": [
    { question: "How do I find a product?", answer: "Search by product name or use the skin-care categories in the Shop menu." },
    { question: "How can I contact customer care?", answer: "Send a note to our customer care team and we will be happy to help." },
  ],
  Sustainability: [
    { question: "How does CEIN. approach sustainability?", answer: "We consider ingredient sourcing, packaging and product longevity as part of our ongoing work toward more thoughtful skin care." },
  ],
};

export default function FAQ() {
  const [topic, setTopic] = useState(topics[0]);
  const [open, setOpen] = useState(0);

  return (
    <main className="mx-auto grid min-h-[680px] max-w-[1400px] gap-12 px-6 py-12 sm:px-10 lg:grid-cols-[0.65fr_1.35fr] lg:px-[8.5%] lg:py-16">
      <aside>
        <h1 className="font-display text-3xl">Topics</h1>
        <ul className="mt-6 space-y-2">
          {topics.map((item, i) => (
            <li key={item}>
              <button type="button" onClick={() => { setTopic(item); setOpen(0); }} aria-pressed={topic === item} className={cn("flex w-full items-center gap-3 py-2 text-left text-base", topic === item && "font-bold")}>
                <span aria-hidden="true" className="flex size-5 items-center justify-center text-lg">{["♧", "⌑", "▱", "▣", "◇"][i]}</span>{item}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div>
        {topics.map((item) => (
          <section key={item} hidden={topic !== item}>
            <h2 className="sr-only">{item}</h2>
            <div className="divide-y divide-sand-400 border-y border-sand-400">
              {[...(questions[item] ?? []), ...(item === topics[0] ? [
                { question: "General product information", answer: "Explore our product pages for usage, skin-feel and ingredient information, or contact our team for guidance." },
                { question: "Product ingredients", answer: "Ingredient details are listed on each product page. If you have a specific sensitivity, please contact our team before use." },
              ] : [])].map((faq, i) => (
                <div key={faq.question}>
                  <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-5 text-left text-xl sm:text-2xl">
                    {faq.question}<span aria-hidden="true" className="text-2xl">{open === i ? "⌃" : "⌄"}</span>
                  </button>
                  {open === i && <div className="pb-7 pl-2"><p className="mb-5 leading-7">{faq.answer}</p><ul className="list-inside list-disc space-y-3">{item === topics[0] && <><li><Link to="/info/contact" className="underline">How can I obtain personalised product advice?</Link></li><li><Link to="/info/contact" className="underline">Does CEIN. offer Facial Treatments?</Link></li></>}</ul></div>}
                </div>
              ))}
            </div>
            <div className="mt-16 sm:mt-24">
              <p className="font-display text-2xl leading-relaxed">Cannot find what you are looking for? We warmly invite you to contact us.</p>
              <ArrowLink to="/info/contact" variant="outline" className="mt-6 w-[210px]">Contact Us</ArrowLink>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
