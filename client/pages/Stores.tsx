import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const stores = [
  { name: "St.Spring Valley", address: "8823 Sycamore St.", city: "Spring Valley, NY 10977", phone: "(214) 579-0909", email: "st.springvalley@cein.com", region: "New York" },
  { name: "Westbury", address: "8471 Depot Ave.", city: "Westbury, NY 11590", region: "New York" },
  { name: "Brooklyn", address: "480 Second St.", city: "Brooklyn, NY 11224", region: "New York" },
  { name: "Buffalo", address: "444 NE. Old York St.", city: "Buffalo, NY 14221", region: "New York" },
  { name: "Webster", address: "613 Cemetery Ave.", city: "Webster, NY 14580", region: "New York" },
  { name: "Brooklyn", address: "419 Schoolhouse St.", city: "Brooklyn, NY 11236", region: "New York" },
];
const regions = ["New York", "California", "Texas", "Kansas"];

export default function Stores() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("New York");
  const [selected, setSelected] = useState(0);
  const filtered = useMemo(() => stores.filter((store) => store.region === region && `${store.name} ${store.address} ${store.city}`.toLowerCase().includes(query.toLowerCase())), [query, region]);
  const selectedStore = filtered[selected] ?? filtered[0];

  return (
    <main className="grid min-h-[calc(100vh-80px)] lg:grid-cols-[minmax(245px,0.7fr)_minmax(350px,1.15fr)_minmax(390px,1.15fr)]">
      <aside className="border-b border-sand-300 px-6 py-8 lg:border-b-0 lg:border-r lg:px-10">
        <form onSubmit={(e) => e.preventDefault()} className="flex border-b border-foreground">
          <label className="sr-only" htmlFor="store-search">Search by location</label>
          <input id="store-search" value={query} onChange={(e) => { setQuery(e.target.value); setSelected(0); }} placeholder="Enter a city or postcode" className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-sand-400" />
          <button type="submit" aria-label="Search stores" className="px-2"><Search size={20} strokeWidth={1.25} /></button>
        </form>
        <p className="mt-8">District</p>
        <ul className="mt-2 space-y-1">
          {regions.map((item) => (
            <li key={item}><button type="button" onClick={() => { setRegion(item); setSelected(0); }} aria-pressed={region === item} className={`py-1 text-xl ${region === item ? "font-medium" : "text-muted-foreground"}`}>{item}</button></li>
          ))}
        </ul>
      </aside>

      <section aria-label="Store results" className="max-h-[600px] overflow-y-auto px-6 py-4 sm:px-10 lg:max-h-[calc(100vh-80px)] lg:py-6">
        {filtered.length ? <ul className="divide-y divide-transparent">
          {filtered.map((store, i) => (
            <li key={`${store.name}-${store.address}`}>
              <button type="button" onClick={() => setSelected(i)} aria-pressed={selectedStore?.address === store.address} className="flex min-h-[88px] w-full items-start gap-5 py-4 text-left">
                <span className={`mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${selectedStore?.address === store.address ? "border-foreground bg-foreground text-white" : "border-foreground"}`} aria-hidden="true">{selectedStore?.address === store.address ? "✓" : ""}</span>
                <span><strong className="block">{store.name}</strong><span className="mt-1 block text-muted-foreground">{store.address} {store.city}</span></span>
              </button>
            </li>
          ))}
        </ul> : <p className="py-8 text-base">No stores found in this area.</p>}
      </section>

      <section className="flex flex-col border-t border-sand-300 lg:border-l lg:border-t-0">
        <div className="relative min-h-[300px] flex-1 overflow-hidden bg-sand-200 sm:min-h-[390px]">
          <img src="/images/store-map.jpg" alt="Map around Spring Valley, New York" className="absolute inset-0 size-full object-cover" />
          <MapPin aria-hidden="true" className="absolute left-1/2 top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 fill-foreground text-background" />
        </div>
        {selectedStore ? (
          <div className="bg-sand-200 px-6 py-6 sm:px-10">
            <h1 className="font-bold">{selectedStore.name}</h1>
            <p className="mt-2">{selectedStore.address} {selectedStore.city}</p>
            {selectedStore.phone && <p className="mt-1">{selectedStore.phone}</p>}
            {selectedStore.email && <a href={`mailto:${selectedStore.email}`} className="mt-1 inline-block underline">{selectedStore.email}</a>}
          </div>
        ) : <div className="bg-sand-200 px-6 py-6">Choose a region with stores to view its details.</div>}
        <Button size="cta" className="h-16 w-full" onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(selectedStore ? `${selectedStore.address} ${selectedStore.city}` : region)}`, "_blank", "noopener,noreferrer")}>Take me there</Button>
      </section>
    </main>
  );
}
