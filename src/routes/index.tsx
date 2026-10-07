import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jamaica Explorer Pass — Ocho Rios & St Ann coupons" },
      { name: "description", content: "One J$3,995 digital coupon pass for dining, attractions and tours in Ocho Rios & St Ann. 90 days, WhatsApp booking help, 20% to Jamaican education." },
      { property: "og:title", content: "Jamaica Explorer Pass — Winter 2026/27" },
      { property: "og:description", content: "Dining & attraction discounts across Ocho Rios and St Ann, plus a booking help desk." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const BUY_URL = "https://wa.me/18760000000?text=I%27d%20like%20to%20buy%20the%20Jamaica%20Explorer%20Pass";
const PDF = "/downloads/Jamaica_Explorer_Coupon_Book.pdf";

const offers = [
  ["Dining", "Seaside Jerk Shack", "15% off food bill, up to 4 guests"],
  ["Dining", "Island Spice Café", "Free dessert with any 2 mains"],
  ["Dining", "Coconut Grove Grill", "15% off dinner, Mon–Thu"],
  ["Dining", "Blue Mahoe Bakery", "Buy 2 patties, get 1 free"],
  ["Attraction", "Falls Adventure Park", "J$1,500 off adult admission"],
  ["Attraction", "Rainforest Zip Line", "10% off any canopy tour"],
  ["Attraction", "Botanical Garden Walk", "2-for-1 guided walk"],
  ["Water", "Reef Glass-Bottom Boat", "15% off 1-hour reef tour"],
  ["Water", "Bay Kayak Rentals", "Free extra hour on any rental"],
  ["Tour", "Explorer Signature Day", "J$2,000 off our St Ann day tour"],
];

const steps = [
  ["Buy", "Get your pass instantly as a digital coupon book."],
  ["Activate", "Start your 90 days when you arrive. Activate by 31 March 2027."],
  ["Show & save", "Show the coupon, pay the vendor the discounted price."],
  ["Get help", "Our WhatsApp desk books tables & tours, 9am–6pm."],
];

function Index() {
  return (
    <main>
      <section className="relative min-h-[92vh] overflow-hidden">
        <img src={hero} alt="Ocho Rios coastline and waterfalls at sunset" width={1600} height={1008} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero" />
        <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-primary-foreground">
          <span className="font-display text-xl font-extrabold">Jamaica Explorer</span>
          <a href="#buy" className="rounded-full bg-secondary px-5 py-2 text-sm font-bold text-secondary-foreground">Get the pass</a>
        </nav>
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col justify-end px-6 pb-16 pt-32 text-primary-foreground md:pt-56">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Winter 2026/27 · Ocho Rios & St Ann</p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.02] md:text-7xl">Eat, explore & save <em className="font-medium text-secondary">like a local.</em></h1>
          <p className="mt-6 max-w-xl text-lg opacity-90">One coupon pass for restaurants, attractions and tours — with a real person on WhatsApp to help you book.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#buy" className="rounded-full bg-secondary px-7 py-4 font-bold text-secondary-foreground shadow-ticket">Buy for J$3,995</a>
            <a href={PDF} target="_blank" rel="noreferrer" className="rounded-full border border-primary-foreground/60 px-7 py-4 font-semibold">Preview the coupon book</a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-4">
        {steps.map(([t, d], i) => (
          <div key={t}>
            <div className="font-display text-5xl font-extrabold text-secondary">0{i + 1}</div>
            <h3 className="mt-2 text-xl font-bold">{t}</h3>
            <p className="mt-1 text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="bg-muted py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-4xl font-extrabold md:text-5xl">See every offer before you buy</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">No surprises — here's what's inside the pass. You pay vendors directly at the discounted price.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offers.map(([cat, name, deal]) => (
              <article key={name} className="ticket-edge rounded-2xl bg-card p-6">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase text-secondary-foreground">{cat}</span>
                <h3 className="mt-4 text-2xl font-bold text-primary">{name}</h3>
                <p className="mt-2 font-semibold">{deal}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-extrabold">Save more than it costs</h2>
          <p className="mt-4 text-muted-foreground">Example trip: three dinners at J$8,000 with 15% off saves J$3,600. Two attraction visits save J$3,000 more.</p>
        </div>
        <div className="rounded-3xl bg-primary p-8 text-primary-foreground shadow-ticket">
          <div className="flex justify-between border-b border-primary-foreground/20 py-3"><span>3 dinners</span><span>J$3,600</span></div>
          <div className="flex justify-between border-b border-primary-foreground/20 py-3"><span>2 attractions</span><span>J$3,000</span></div>
          <div className="flex justify-between border-b border-primary-foreground/20 py-3"><span>Pass price</span><span>− J$3,995</span></div>
          <div className="flex justify-between pt-4 font-display text-3xl font-extrabold text-secondary"><span>You keep</span><span>J$2,605</span></div>
          <p className="mt-3 text-xs opacity-70">Illustrative example only.</p>
        </div>
      </section>

      <section id="buy" className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Explorer Pass · Winter 2026/27</p>
          <h2 className="mt-3 text-6xl font-extrabold">J$3,995</h2>
          <ul className="mx-auto mt-8 grid max-w-md gap-2 text-left">
            {["10+ dining, attraction & tour offers", "Valid 90 days after you activate", "WhatsApp booking help, 9am–6pm", "20% of pass revenue supports Jamaican education"].map((x) => (
              <li key={x} className="flex gap-3"><span className="text-secondary">✓</span>{x}</li>
            ))}
          </ul>
          <a href={BUY_URL} target="_blank" rel="noreferrer" className="mt-10 inline-block rounded-full bg-secondary px-10 py-4 text-lg font-bold text-secondary-foreground">Buy the pass</a>
          <p className="mt-4 text-sm opacity-70">Hotels & Airbnb hosts: share the pass with guests for free — ask us how.</p>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-muted-foreground">© 2026 Jamaica Explorer · Ocho Rios, St Ann</footer>
    </main>
  );
}
