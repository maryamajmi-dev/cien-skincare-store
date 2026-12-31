import { Link } from "react-router-dom";
import { FacebookIcon, InstagramIcon, LogoIcon, TwitterIcon } from "@/components/shop/icons";

const columns = [
  { title: "Products", links: [["Inner Care", "/shop?category=Inner%20Care"], ["Skin Care", "/shop"], ["Scalp Care", "/shop?category=Scalp%20Care"]] },
  { title: "Guides", links: [["News", "/journal"], ["Vision", "/about"], ["Q&A", "/faq"]] },
  { title: "Service", links: [["About Concierge", "/info/concierge"], ["Online Consultation", "/info/consultation"], ["Market", "/info/market"]] },
  { title: "Contact", links: [["Contact Us", "/info/contact"]] },
];

const legal = [
  ["Company Profile", "/info/company-profile"],
  ["Privacy policy", "/info/privacy-policy"],
  ["Cancellation policy", "/info/cancellation-policy"],
  ["Terms of service", "/info/terms-of-service"],
  ["Refund/Return Policy", "/info/refund-return-policy"],
];

const socials = [
  { label: "Twitter", href: "https://twitter.com", Icon: TwitterIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer className="bg-primary px-6 pb-12 pt-[68px] text-white sm:px-10">
      <div className="grid gap-12 lg:grid-cols-[383px_1fr] lg:gap-0">
        <div className="flex flex-col items-start gap-6">
          <Link to="/" aria-label="CEIN. home">
            <LogoIcon />
          </Link>
          <p className="text-[13px] uppercase tracking-[0.02em] text-sand-400">Follow us</p>
          <div className="flex gap-4">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="hover:opacity-70">
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-0">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="mb-6 text-sm font-bold">{column.title}</h2>
              <ul className="space-y-3.5">
                {column.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-16 flex flex-col gap-4 text-[11px] tracking-[0.02em] text-sand-400 lg:mt-[150px] lg:grid lg:grid-cols-[383px_1fr] lg:gap-0">
        <p>CEIN. 2019 KINS All rights reserved.</p>
        <ul className="flex flex-wrap gap-x-[18px] gap-y-2">
          {legal.map(([label, to]) => (
            <li key={label}>
              <Link to={to} className="hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
