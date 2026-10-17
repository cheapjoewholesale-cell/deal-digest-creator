import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useMemo, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { VirtualCard } from "@/components/VirtualCard";
import { TripSections } from "@/components/TripSections";
import hero from "@/assets/hero.jpg";
import { offers, categories, type Category } from "@/lib/offers";

const DealsMap = lazy(() => import("@/components/DealsMap"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jamaica Explorer Pass — Jamaica-wide virtual card" },
      { name: "description", content: "Discover Jamaica with a J$3,995 virtual discount card. Explore travel ideas, dining, attractions, tours and stays, and activate your issued card online." },
      { property: "og:title", content: "Jamaica Explorer Pass — Winter 2026/27" },
      { property: "og:description", content: "Explore Jamaica, plan your savings and activate your virtual Jamaica Explorer Pass." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PRICE = 3995;
const fmt = (n: number) => "J$" + n.toLocaleString("en-US");
const emoji: Record<Category, string> = { Dining: "🍽", Attraction: "🌿", Water: "🌊", Tour: "🚐" };

const faqs = [
  ["Is admission included?", "No — the pass gives you discounts. You pay each vendor directly at the discounted price."],
  ["When does my 90 days start?", "When you activate it, not when you buy. Activate any time before 31 March 2027."],
  ["Do I need to print anything?", "No. Your pass is a virtual card. Activate it online and show the active card on your phone."],
  ["Where does the donation go?", "20% of pass revenue received goes to Jamaican education programmes."],
  ["Can someone help me book?", "Explore custom tour and stay ideas below. Booking enquiries can be prepared now; our booking contact is not connected yet."],
];

function Index() {
  const [cat, setCat] = useState<"All" | Category>("All");
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [picked, setPicked] = useState<string[]>(["Seaside Jerk Shack", "Coconut Grove Grill", "Falls Adventure Park", "Reef Glass-Bottom Boat"]);
  const shown = useMemo(() => offers.filter((o) => cat === "All" || o.cat === cat), [cat]);
  const total = offers.filter((o) => picked.includes(o.name)).reduce((s, o) => s + o.save, 0);
  const net = total - PRICE;
  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  const selectDeal = (name: string) => {
    setActive(name);
    const container = listRef.current;
    const card = container?.querySelector<HTMLElement>(`[data-offer="${name}"]`);
    if (container && card) container.scrollTo({ top: card.offsetTop - container.offsetTop, behavior: "smooth" });
  };

  return (
    <main className="overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-[88svh] overflow-hidden">
        <img src={hero} alt="Ocho Rios coastline and waterfalls at sunset" width={1600} height={1008} className="absolute inset-0 h-full w-full scale-105 object-cover" />
        <div className="absolute inset-0 bg-hero" />
        <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5 text-primary-foreground">
          <span className="font-display text-xl font-extrabold">Jamaica Explorer</span>
          <div className="hidden gap-6 text-sm font-semibold md:flex">
            <a href="#card">My card</a><a href="#map">Map</a><a href="#calc">Savings</a><a href="#tours">Custom tours</a><a href="#stays">Places to stay</a><a href="#faq">FAQ</a>
          </div>
          <a href="#buy" className="rounded-full bg-secondary px-5 py-2 text-sm font-bold text-secondary-foreground">Get the pass</a>
        </nav>
        <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-10 px-6 pb-16 pt-20 text-primary-foreground md:grid-cols-[1.4fr_1fr] md:pt-40">
          <div className="animate-rise">
            <p className="glass mb-5 inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em]">Winter 2026/27 · Discover Jamaica</p>
            <h1 className="text-5xl font-extrabold leading-[0.98] md:text-8xl">Jamaica <span className="text-gradient italic">Explorer</span> Pass</h1>
            <p className="mt-6 max-w-xl text-lg opacity-90">One virtual card for your Jamaican journey. Discover dining, adventures and island escapes — from Kingston to Negril, Montego Bay to the south coast.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#buy" className="rounded-full bg-secondary px-7 py-4 font-bold text-secondary-foreground shadow-ticket transition hover:scale-105">View the {fmt(PRICE)} card</a>
              <a href="#map" className="glass rounded-full px-7 py-4 font-semibold transition hover:scale-105">Explore the map →</a>
            </div>
          </div>
          <div className="animate-floaty hidden md:block">
            <div className="glass rounded-3xl p-6 shadow-ticket">
              <p className="text-xs font-bold uppercase tracking-widest text-secondary">Explorer Pass</p>
              <p className="mt-2 font-display text-4xl font-extrabold">{fmt(6600)}</p>
              <p className="text-sm opacity-80">illustrative savings — not a guaranteed return</p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center text-sm">
                {[["10", "samples"], ["90", "days"], ["20%", "to schools"]].map(([a, b]) => (
                  <div key={b} className="rounded-xl bg-primary/60 py-3"><div className="font-display text-2xl font-extrabold">{a}</div>{b}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden bg-secondary py-3 text-secondary-foreground">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-lg font-bold">
          {[...offers, ...offers].map((o, i) => <span key={i}>{emoji[o.cat]} {o.name} — {o.deal}</span>)}
        </div>
      </div>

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
        <p className="mt-4 text-sm text-muted-foreground">Our current sample deals are around Ocho Rios & St Ann. Jamaica-wide partners are being developed; these vendors, offers and locations are not verified.</p>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative z-0 h-[420px] overflow-hidden rounded-3xl border border-border shadow-ticket lg:h-[560px]">
            <ClientOnly fallback={<div className="h-full w-full animate-pulse bg-muted" />}>
              <Suspense fallback={<div className="h-full w-full animate-pulse bg-muted" />}>
                <DealsMap offers={shown} active={active} onSelect={selectDeal} />
              </Suspense>
            </ClientOnly>
          </div>
          <div ref={listRef} className="relative grid max-h-[560px] gap-3 overflow-y-auto pr-1">
            {shown.map((o) => (
              <Button key={o.name} data-offer={o.name} aria-pressed={active === o.name} variant="ghost" onClick={() => selectDeal(o.name)} className={`block h-auto whitespace-normal rounded-2xl border p-4 text-left transition ${active === o.name ? "border-primary bg-primary text-primary-foreground hover:bg-primary" : "border-border bg-card hover:border-primary"}`}>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider opacity-80"><span>{emoji[o.cat]} {o.cat}</span><span>save ~{fmt(o.save)}</span></div>
                <div className="mt-1 font-display text-xl font-bold">{o.name}</div>
                <div className="text-sm">{o.deal}</div>
                <div className="mt-1 text-xs opacity-70">📍 {o.area}</div>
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
            <p className="mt-3 opacity-80">Tap the deals you'd actually use.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {offers.map((o) => (
                <Button key={o.name} aria-pressed={picked.includes(o.name)} variant="ghost" onClick={() => toggle(o.name)} className={`h-auto whitespace-normal rounded-full border px-4 py-2 text-sm font-semibold transition ${picked.includes(o.name) ? "border-secondary bg-secondary text-secondary-foreground hover:bg-secondary" : "border-primary-foreground/30 hover:border-secondary"}`}>
                  {emoji[o.cat]} {o.name}
                </Button>
              ))}
            </div>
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
            <a href="#buy" className="mt-6 block rounded-full bg-secondary py-3 text-center font-bold text-secondary-foreground">Get the pass</a>
          </div>
        </div>
      </section>

      <VirtualCard />
      <TripSections />

      {/* HOW */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-4xl font-extrabold md:text-5xl">Four steps to island savings</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {[["Buy", "Receive your virtual card once card sales are available."], ["Activate", "Start your 90 days when you arrive."], ["Show & save", "Show your active card and use eligible partner offers."], ["Get help", "Plan tours and stays; booking support is coming soon."]].map(([t, d], i) => (
            <div key={t} className="group rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-ticket">
              <div className="font-display text-5xl font-extrabold text-secondary transition group-hover:text-primary">0{i + 1}</div>
              <h3 className="mt-3 text-xl font-bold">{t}</h3>
              <p className="mt-1 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[["🎓", "20% to education", "Every pass helps fund Jamaican classrooms."], ["📱", "No app needed", "Your virtual card opens in your phone’s browser."], ["🏡", "Free for hosts", "Hotels & Airbnbs can share the pass with guests."]].map(([e, t, d]) => (
            <div key={t} className="rounded-3xl bg-muted p-6"><div className="text-3xl">{e}</div><h3 className="mt-3 text-xl font-bold">{t}</h3><p className="text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-muted py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center text-4xl font-extrabold">Good to know</h2>
          <div className="mt-8 grid gap-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="group rounded-2xl bg-card p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold">{q}<span className="text-xl text-primary transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* BUY */}
      <section id="buy" className="relative overflow-hidden py-24">
        <img src={hero} alt="" aria-hidden loading="lazy" width={1600} height={1008} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero" />
        <div className="glass relative mx-auto max-w-xl rounded-3xl p-10 text-center text-primary-foreground">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">Explorer Pass · Winter 2026/27</p>
          <h2 className="mt-3 text-7xl font-extrabold">{fmt(PRICE)}</h2>
          <ul className="mx-auto mt-6 grid max-w-sm gap-2 text-left">
            {["Virtual card for participating partner offers", "Valid 90 days after you activate", "Jamaica-wide travel inspiration", "20% supports Jamaican education"].map((x) => (
              <li key={x} className="flex gap-3"><span className="text-secondary">✓</span>{x}</li>
            ))}
          </ul>
          <Button disabled variant="secondary" className="mt-8 h-auto whitespace-normal rounded-full px-8 py-4 text-lg font-bold">Ordering coming soon</Button>
          <p className="mt-3 text-sm">Checkout and our WhatsApp contact are not yet connected.</p>
          <Button asChild variant="link" className="mt-4 text-primary-foreground"><a href="#card">Already have a card? Activate it</a></Button>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-muted-foreground">© 2026 Jamaica Explorer · Jamaica</footer>
    </main>
  );
}
