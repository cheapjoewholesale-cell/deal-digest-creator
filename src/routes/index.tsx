import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDown, Palmtree, Compass, Users, MapPin } from "lucide-react";
import { pageHead } from "@/lib/page-head";
import hero from "@/assets/jamaica-friends-hero.jpg";
import tours from "@/assets/custom-tours.jpg";
import stays from "@/assets/places-to-stay.jpg";
export const Route = createFileRoute("/")({ head: () => pageHead("Discover Jamaica — Winter 2026/27", "Discover Jamaica with virtual membership, a coupon and offer book, concierge trip planning and a verified traveler community. Winter membership until 31 March 2027."), component: Index });
function Index() { return <main className="overflow-x-hidden">
      {/* HERO */}
      <section className="luxury-hero relative overflow-hidden">
        <img src={hero} alt="A group of friends laughing together beside turquoise water on a Jamaican beach" width={1920} height={1088} fetchPriority="high" className="hero-photo absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero" />
        <div className="hero-content relative z-10 mx-auto max-w-6xl px-6 text-primary-foreground">
          <div className="animate-rise">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]"><span className="h-px w-8 bg-secondary" /> Winter 2026/27 · One love. One island.</p>
            <h1 className="hero-title font-display font-extrabold">Discover<br /><span className="italic text-secondary">Jamaica</span></h1>
            <p className="mt-6 max-w-md text-base leading-relaxed">Good company. Unforgettable places. One virtual membership for dining, adventures and island escapes — with concierge trip planning and a community of verified travelers, from Kingston to Negril.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="secondary" className="h-12 px-6 font-bold"><Link to="/membership">Join for J$3,995 <ArrowUpRight /></Link></Button>
              <Button asChild variant="ghost" className="h-12 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/explore">Explore Jamaica <ArrowDown /></Link></Button>
            </div>
          </div>
          <p className="mt-6 text-xs font-semibold text-secondary">A winter of discovery · Valid until 31 March 2027</p>
        </div>
      </section>

      <div className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-5 text-xs font-semibold uppercase tracking-[0.12em]">
          <span className="flex items-center gap-2"><Palmtree className="size-5 text-secondary" /> Kingston to Negril & beyond</span><span>Winter ends · 31 March 2027</span><span>Part proceeds support education in Jamaica</span>
        </div>
      </div>


<section className="mx-auto max-w-6xl px-6 py-16">
  <p className="text-xs font-bold uppercase text-primary">Make the island your own</p><h2 className="mt-3 text-4xl font-bold md:text-5xl">A Jamaican winter, well spent.</h2>
  <div className="mt-10 grid gap-6 md:grid-cols-3">
    {([{ to: "/explore", title: "Discover the island", copy: "City culture, mountain air and coastal escapes. Find your kind of Jamaica.", image: hero }, { to: "/tours", title: "Your own adventure", copy: "Waterfalls, island flavours and days designed around your group.", image: tours }, { to: "/stays", title: "Find your island base", copy: "Explore places-to-stay ideas for your next Jamaican escape.", image: stays }] as const).map(item => <article key={item.to} className="overflow-hidden rounded-lg border border-border bg-card"><img src={item.image} alt={item.title} loading="lazy" className="aspect-[3/2] w-full object-cover" /><div className="p-6"><h3 className="text-2xl font-bold">{item.title}</h3><p className="mt-3 text-sm text-muted-foreground">{item.copy}</p><Button asChild variant="link" className="mt-4 px-0"><Link to={item.to}>Explore <ArrowUpRight /></Link></Button></div></article>)}
  </div>
</section>
<section className="bg-muted py-16"><div className="mx-auto max-w-6xl px-6"><p className="text-xs font-bold uppercase text-primary">Membership with more</p><h2 className="mt-3 max-w-3xl text-4xl font-bold">Good discoveries. Great company.</h2><div className="mt-10 grid gap-8 md:grid-cols-3"><article><Compass className="size-7 text-primary" /><h3 className="mt-4 text-2xl font-bold">A concierge by your side</h3><p className="mt-3 text-muted-foreground">AI and human assistance with trip planning, tours and reservations is included with every membership.</p><Button asChild variant="link" className="mt-3 px-0"><Link to="/concierge">Concierge & community <ArrowUpRight /></Link></Button></article><article><Users className="size-7 text-primary" /><h3 className="mt-4 text-2xl font-bold">Find your people</h3><p className="mt-3 text-muted-foreground">Confirmed membership connects you to our WhatsApp community of verified travelers and members.</p></article><article><MapPin className="size-7 text-primary" /><h3 className="mt-4 text-2xl font-bold">Offers worth exploring</h3><p className="mt-3 text-muted-foreground">Your virtual card links to your coupon/offer book. Activate membership to redeem eligible offers.</p><Button asChild variant="link" className="mt-3 px-0"><Link to="/offers">Offers & island map <ArrowUpRight /></Link></Button></article></div><p className="mt-8 text-xs text-muted-foreground">Partner offers are currently samples. Checkout, concierge contact and community invitations are not yet connected.</p></div></section>
<section className="bg-primary py-16 text-primary-foreground"><div className="mx-auto max-w-6xl px-6"><p className="text-xs font-bold uppercase text-secondary">Winter 2026/27</p><h2 className="mt-3 text-4xl font-bold">Your next chapter is Jamaica.</h2><p className="mt-4 max-w-xl">Virtual membership, an offer book and help planning your stay. Valid until 31 March 2027.</p><div className="mt-8 flex flex-wrap gap-3"><Button asChild variant="secondary"><Link to="/membership">Explore membership <ArrowUpRight /></Link></Button><Button asChild variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground"><Link to="/activate">Activate your membership</Link></Button></div></div></section>
</main>; }
