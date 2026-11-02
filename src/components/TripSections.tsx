import { useState } from "react";
import { ArrowUpRight, Check, Copy, MapPin, Palmtree, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import tourImage from "@/assets/custom-tours.jpg";
import stayImage from "@/assets/places-to-stay.jpg";

export function TripSections({ only }: { only?: "tours" | "stays" }) {
  const [request, setRequest] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [details, setDetails] = useState({ dates: "", guests: "", preferences: "" });
  const enquiry = `Jamaica Explorer — ${request}\nTravel dates: ${details.dates}\nGuests: ${details.guests}\nPreferences: ${details.preferences}`;
  const openRequest = (kind: string) => { setRequest(kind); setCopied(false); };

  return <>
    {only !== "stays" && <section id="tours" className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-bold uppercase text-primary">Beyond the virtual card</p>
        <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Custom tours. Your kind of Jamaica.</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">Waterfalls, island flavours or a slow day by the sea — start with what you love, then shape a trip around it.</p>
        <figure className="mt-8">
          <img src={tourImage} alt="Tropical waterfall and turquoise pools, illustrating a nature-focused tour" width={1536} height={1024} loading="lazy" className="aspect-[21/9] w-full rounded-lg object-cover max-sm:aspect-[4/3]" />
          <figcaption className="mt-2 text-xs text-muted-foreground">Illustrative travel image · Tour ideas, not confirmed itineraries.</figcaption>
        </figure>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["Waterfalls & nature", "Freshwater pools, rainforest walks and a little adventure. Choose the pace that suits your group."],
            ["Food & island culture", "Build a day around Jamaican flavours, local markets and the stories behind the places."],
            ["Coast & easy-going days", "Beach time, scenic stops and room to linger. A gentler itinerary for your own group."],
          ].map(([name = "Custom tour", copy]) => <article key={name} className="rounded-lg border border-border bg-card p-6">
            <Compass className="size-6 text-primary" /><h3 className="mt-4 text-2xl font-bold">{name}</h3><p className="mt-3 text-muted-foreground">{copy}</p>
            <Button variant="link" className="mt-4 h-auto whitespace-normal px-0 text-left" onClick={() => openRequest(name)}>Plan this tour <ArrowUpRight /></Button>
          </article>)}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Custom tours are separate from the pass. Prices, transport and availability must be confirmed before booking.</p>
      </div>
    </section>}
    {only !== "tours" && <section id="stays" className="bg-muted py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-bold uppercase text-primary">Make yourself at home</p>
        <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Places to stay</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">Find your base in Jamaica — close to the coast, the town or a quieter corner of the island.</p>
        <figure className="mt-8">
          <img src={stayImage} alt="Illustrative seaside villa terrace overlooking the Caribbean" width={1536} height={1024} loading="lazy" className="aspect-[21/9] w-full rounded-lg object-cover max-sm:aspect-[4/3]" />
          <figcaption className="mt-2 text-xs text-muted-foreground">Illustrative accommodation image · Not a listed or bookable property.</figcaption>
        </figure>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["Hotels & resorts", "For a serviced stay", "Montego Bay · Negril · Ocho Rios", "Consider beach access, meal plans and transfer costs when comparing your options."],
            ["Villas & apartments", "For space and independence", "North coast · South coast · Kingston", "Look for the bedrooms, kitchen facilities and shared or private spaces your group needs."],
            ["Guesthouses & small stays", "For a smaller-scale base", "Portland · Blue Mountains · Countryside", "Compare the location, transport options and amenities before choosing your stay."],
          ].map(([name = "Places to stay", tagline, area, copy]) => <article key={name} className="rounded-lg border border-border bg-card p-6">
            <Palmtree className="size-6 text-primary" /><p className="mt-4 text-xs font-semibold uppercase text-muted-foreground">{tagline}</p><h3 className="mt-2 text-2xl font-bold">{name}</h3>
            <p className="mt-3 flex items-center gap-2 text-sm text-primary"><MapPin className="size-4 shrink-0" />{area}</p><p className="mt-3 text-muted-foreground">{copy}</p>
            <Button variant="link" className="mt-4 h-auto whitespace-normal px-0 text-left" onClick={() => openRequest(name)}>Prepare a stay enquiry <ArrowUpRight /></Button>
          </article>)}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Property listings are coming soon. No accommodation rates, availability or pass discounts are confirmed.</p>
      </div>
    </section>}
    <Dialog open={request !== null} onOpenChange={(open) => { if (!open) setRequest(null); }}>
      <DialogContent className="max-h-[90svh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg">
        <DialogHeader><DialogTitle>{request}</DialogTitle><DialogDescription>Prepare your enquiry. Nothing is sent or booked; our contact details are not yet connected.</DialogDescription></DialogHeader>
        <form className="grid gap-4" onSubmit={async (event) => {
          event.preventDefault();
          try { await navigator.clipboard.writeText(enquiry); setCopied(true); } catch { setCopied(false); }
        }}>
          <label className="grid gap-2 text-sm font-semibold">Travel dates<input required value={details.dates} onChange={(e) => { setCopied(false); setDetails({ ...details, dates: e.target.value }); }} placeholder="e.g. 10–17 January 2027" className="rounded-md border border-input bg-background px-3 py-2 font-normal" /></label>
          <label className="grid gap-2 text-sm font-semibold">Number of guests<input required type="number" min="1" value={details.guests} onChange={(e) => { setCopied(false); setDetails({ ...details, guests: e.target.value }); }} className="rounded-md border border-input bg-background px-3 py-2 font-normal" /></label>
          <label className="grid gap-2 text-sm font-semibold">Preferences & budget<textarea required rows={3} value={details.preferences} onChange={(e) => { setCopied(false); setDetails({ ...details, preferences: e.target.value }); }} className="rounded-md border border-input bg-background px-3 py-2 font-normal" /></label>
          <Button type="submit">{copied ? <Check /> : <Copy />}{copied ? "Enquiry copied" : "Copy enquiry"}</Button>
          <p aria-live="polite" className="text-xs text-muted-foreground">{copied ? "Your enquiry is copied, not sent. Keep it until contact details are available." : "Keep a copy of your trip details for your booking enquiry."}</p>
        </form>
      </DialogContent>
    </Dialog>
  </>;
}