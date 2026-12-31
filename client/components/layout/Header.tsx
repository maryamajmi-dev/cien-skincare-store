import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BagIcon, CaretDownIcon, HeartIcon, LogoIcon, MagnifyingGlassIcon, UserIcon } from "@/components/shop/icons";
import { useShop } from "@/context/shop";
import { shopMenu } from "@/data/navigation";
import { cn } from "@/lib/utils";

const links = [
  { label: "Shop", to: "/shop" },
  { label: "About Us", to: "/about" },
  { label: "Journal", to: "/journal" },
  { label: "Stores", to: "/stores" },
];

export function Header() {
  const { cartCount, saved } = useShop();
  const location = useLocation();
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setShopOpen(false);
    setMobileOpen(false);
  }, [location.key]);

  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setShopOpen(false);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const navClass = (active: boolean) =>
    cn(
      "relative py-7 text-sm after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-foreground after:opacity-0 hover:after:opacity-100",
      active && "after:opacity-100",
    );

  return (
    <header className="relative z-40 border-b border-foreground bg-background">
      <div className="flex h-16 items-center justify-between px-4 sm:px-8 lg:h-20">
        <div className="flex flex-1 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="size-5" strokeWidth={1.25} /> : <Menu className="size-5" strokeWidth={1.25} />}
          </button>
        </div>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-[22px] lg:flex">
          {links.map(({ label, to }) =>
            label === "Shop" ? (
              <button
                key={to}
                type="button"
                onClick={() => setShopOpen((o) => !o)}
                aria-expanded={shopOpen}
                className={navClass(shopOpen || location.pathname.startsWith(to))}
              >
                {label}
              </button>
            ) : (
              <Link key={to} to={to} className={navClass(!shopOpen && location.pathname.startsWith(to))}>
                {label}
              </Link>
            ),
          )}
        </nav>

        <Link to="/" aria-label="CEIN. home">
          <LogoIcon />
        </Link>

        <div className="flex flex-1 items-center justify-end gap-4 sm:gap-7">
          <Link to="/search" aria-label="Search">
            <MagnifyingGlassIcon />
          </Link>
          <span className="hidden items-center gap-1 sm:flex">
            EN <CaretDownIcon />
          </span>
          <Link to="/wishlist" aria-label={`Wishlist, ${saved.length} items`} className="hidden items-center gap-1 sm:flex">
            <HeartIcon /> {saved.length}
          </Link>
          <Link to="/account" aria-label="Account" className="hidden sm:block">
            <UserIcon />
          </Link>
          <Link to="/cart" aria-label={`Cart, ${cartCount} items`} className="flex items-center gap-1">
            <BagIcon /> {cartCount}
          </Link>
        </div>
      </div>

      {shopOpen && (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close shop menu"
            onClick={() => setShopOpen(false)}
            className="fixed inset-0 hidden cursor-default lg:block"
            style={{ top: "100%" }}
          />
          <div className="absolute inset-x-0 top-full hidden max-h-[calc(100vh-81px)] overflow-y-auto border-t border-foreground bg-background lg:flex">
            <div className="grid min-h-[637px] flex-1 grid-cols-4 content-start gap-x-4 px-10 pb-12 pt-[89px]">
              {shopMenu.map((group) => (
                <div key={group.title}>
                  <h2 className="mb-4 text-base font-bold">{group.title}</h2>
                  <ul className="space-y-4">
                    {group.items.map((item) => (
                      <li key={item}>
                        <Link
                          to={item === "Shop All" ? "/shop" : `/shop?category=${encodeURIComponent(item)}`}
                          className="text-base hover:underline"
                        >
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link to="/shop" aria-label="Shop featured skin care" className="relative w-[27%] shrink-0">
              <img src="/images/menu-feature.jpg" alt="CEIN. facial serum on a stone ledge" className="absolute inset-0 size-full object-cover" />
            </Link>
          </div>
        </>
      )}

      {mobileOpen && (
        <nav aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[calc(100vh-65px)] overflow-y-auto border-y border-foreground bg-background px-4 py-6 sm:px-8 lg:hidden">
          <ul className="space-y-4">
            {[...links, { label: "Wishlist", to: "/wishlist" }, { label: "Account", to: "/account" }].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="block text-base">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
