import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PassArtwork } from "@/components/PassArtwork";
const PRICE = 3995;
const fmt = (n: number) => "J$" + n.toLocaleString("en-US");
export function MembershipOffer() { return <>
      {/* BUY */}
      <section id="buy" className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-primary" />
        <div className="relative mx-auto max-w-xl px-6 text-center text-primary-foreground">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">Explorer Pass · Winter 2026/27</p>
          <h2 className="mt-3 text-7xl font-extrabold">{fmt(PRICE)}</h2>
          <div className="mx-auto mt-8 max-w-sm text-left"><PassArtwork compact /></div>
          <ul className="mx-auto mt-6 grid max-w-sm gap-2 text-left">
            {["Virtual card for participating partner offers", "Valid until 31 March 2027", "Coupon & offer book with WhatsApp concierge", "AI & human help booking tours and reservations", "WhatsApp community of verified travelers", "Part proceeds support education in Jamaica"].map((x) => (
              <li key={x} className="flex gap-3"><span className="text-secondary">✓</span>{x}</li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-sm text-sm">Once your membership is confirmed, you'll be connected to our WhatsApp concierge, receive your coupon &amp; offer book — digital, with a physical edition planned — and join our WhatsApp community of verified travelers and members.</p>
          <Button asChild variant="secondary" className="mt-8 h-auto whitespace-normal px-8 py-4 text-lg font-bold"><Link to="/contact">Enquire about membership</Link></Button>
          <p className="mt-3 text-sm">Booking enquiries are open. Online checkout and direct WhatsApp access are not yet connected.</p>
          <Button asChild variant="link" className="mt-4 text-primary-foreground"><Link to="/activate">Already have a card? Activate it</Link></Button>
        </div>
      </section>

</>; }
