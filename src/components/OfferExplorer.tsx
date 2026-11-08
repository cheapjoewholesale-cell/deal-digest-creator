import { ClientOnly, Link } from "@tanstack/react-router";
import { lazy, Suspense, useMemo, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin } from "lucide-react";
import { offers, categories, regions, filterOffers, type Category, type RegionFilter } from "@/lib/offers";
const DealsMap = lazy(() => import("@/components/DealsMap"));
const PRICE = 3995;
const fmt = (n: number) => "J$" + n.toLocaleString("en-US");
const emoji: Record<Category, string> = { Dining: "🍽", Attraction: "🌿", Water: "🌊", Tour: "🚐" };

export function OfferExplorer() {
  const [cat, setCat] = useState<"All" | Category>("All");
  const [region, setRegion] = useState<RegionFilter>("All Jamaica");
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [picked, setPicked] = useState<string[]>(["Seaside Jerk Shack", "Coconut Grove Grill", "Falls Adventure Park", "Reef Glass-Bottom Boat"]);
  const shown = useMemo(() => filterOffers(region, cat), [region, cat]);
  const regionalOffers = useMemo(() => filterOffers(region, "All"), [region]);
  const total = offers.filter((o) => picked.includes(o.name)).reduce((s, o) => s + o.save, 0);
  const net = total - PRICE;
  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  const selectDeal = (name: string) => {
    setActive(name);
    const container = listRef.current;
    const card = container?.querySelector<HTMLElement>(`[data-offer="${name}"]`);
    if (container && card) container.scrollTo({ top: card.offsetTop - container.offsetTop, behavior: "smooth" });
  };

 return <>
      {/* MAP */}
      <section id="map" className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">Deal map</p>
            <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Explore Jamaica, region by region</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Button key={c} aria-pressed={cat === c} onClick={() => { setCat(c); setActive(null); }} className={`rounded-full px-4 py-2 text-sm font-bold transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-border"}`}>{c}</Button>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div className="w-full sm:w-80"><label htmlFor="offer-region" className="mb-2 flex items-center gap-2 text-sm font-semibold"><MapPin className="size-4 text-primary" />Where in Jamaica?</label>
            <Select value={region} onValueChange={(value) => { if (value === "All Jamaica" || regions.some(item => item === value)) { setRegion(value as RegionFilter); setActive(null); listRef.current?.scrollTo({ top: 0 }); } }}><SelectTrigger id="offer-region" className="h-11 bg-card"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="All Jamaica">All Jamaica</SelectItem>{regions.map(item => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select>
          </div>
          <p role="status" className="text-sm text-muted-foreground">{shown.length} sample {shown.length === 1 ? "offer" : "offers"} · {region}</p>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Explore sample experiences across six Jamaican regions. All listings, discounts and map locations are illustrative and unverified — not confirmed partners or redeemable offers.</p>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative z-0 h-[420px] overflow-hidden rounded-3xl border border-border shadow-ticket lg:h-[560px]">
            <ClientOnly fallback={<div className="h-full w-full animate-pulse bg-muted" />}>
              <Suspense fallback={<div className="h-full w-full animate-pulse bg-muted" />}>
                <DealsMap offers={shown} region={region} active={active} onSelect={selectDeal} />
              </Suspense>
            </ClientOnly>
          </div>
          <div ref={listRef} className="relative grid max-h-[560px] content-start gap-3 overflow-y-auto pr-1">
            {shown.length === 0 && <div className="py-10 text-center"><MapPin className="mx-auto size-7 text-primary" /><h3 className="mt-4 text-xl font-bold">More discoveries to come</h3><p className="mt-2 text-sm text-muted-foreground">No sample offers in this category for {region} yet.</p><Button variant="outline" className="mt-4" onClick={() => { setCat("All"); setActive(null); }}>Show all categories</Button></div>}
            {shown.map((o) => (
              <Button key={o.name} data-offer={o.name} aria-pressed={active === o.name} variant="ghost" onClick={() => selectDeal(o.name)} className={`block h-auto whitespace-normal rounded-2xl border p-4 text-left transition ${active === o.name ? "border-primary bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider opacity-80"><span>{emoji[o.cat]} {o.cat}</span><span>save ~{fmt(o.save)}</span></div>
                <div className="mt-1 font-display text-xl font-bold">{o.name}</div>
                <div className="text-sm">{o.deal}</div>
                <div className="mt-1 text-xs opacity-70">📍 {o.area} · Sample only</div>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="calc" className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-secondary">Savings calculator</p>
            <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Plan your trip, see your savings</h2>
            <p className="mt-3 opacity-80">Choose sample experiences in {region === "All Jamaica" ? "any region" : region}. Your itinerary keeps selections from across the island.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {regionalOffers.map((o) => (
                <Button key={o.name} aria-pressed={picked.includes(o.name)} variant="ghost" onClick={() => toggle(o.name)} className={`h-auto whitespace-normal rounded-full border px-4 py-2 text-sm font-semibold transition ${picked.includes(o.name) ? "border-secondary bg-secondary text-secondary-foreground hover:bg-secondary" : "border-primary-foreground/30 hover:border-secondary"}`}>
                  {emoji[o.cat]} {o.name}
                </Button>
              ))}
            </div>
            {regionalOffers.length < offers.length && <p className="mt-4 text-sm opacity-80">{picked.filter(name => !regionalOffers.some(o => o.name === name)).length} selections in other regions included in your total.</p>}
          </div>
          <div className="glass self-start rounded-3xl p-8">
            <div className="flex justify-between py-2"><span>Estimated savings</span><span className="font-bold">{fmt(total)}</span></div>
            <div className="flex justify-between border-b border-primary-foreground/20 py-2"><span>Pass price</span><span>− {fmt(PRICE)}</span></div>
            <div className="pt-4 text-sm opacity-80">{net >= 0 ? "You come out ahead by" : "Add a few more deals to break even"}</div>
            <div className={`font-display text-5xl font-extrabold ${net >= 0 ? "text-secondary" : ""}`}>{fmt(Math.abs(net))}</div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-primary-foreground/20">
              <div className="h-full rounded-full bg-secondary transition-all duration-500" style={{ width: `${Math.min(100, (total / PRICE) * 50)}%` }} />
            </div>
            <p className="mt-2 text-xs opacity-60">Estimates for planning only; actual savings depend on your spend.</p>
            <Button asChild variant="secondary" className="mt-6 w-full"><Link to="/membership">Explore membership</Link></Button>
          </div>
        </div>
      </section>

</>;
}
