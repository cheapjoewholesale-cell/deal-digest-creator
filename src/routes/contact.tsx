import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Compass, MessageCircle } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { EnquiryForm } from "@/components/EnquiryForm";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/contact")({ head: () => pageHead("Booking enquiries & concierge", "Send Jamaica Explorer a booking enquiry for tours, stays, dining reservations or personalized concierge trip planning across Jamaica."), component: Contact });
function Contact() {
  return <main><PageIntro eyebrow="Jamaica Explorer · Travel & concierge" title="Let’s plan your Jamaica"><p>A waterfall adventure, a villa escape or dinner with a view. Send your plans and start a conversation with our concierge.</p></PageIntro>
    <section className="mx-auto grid max-w-6xl gap-12 px-6 py-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div><p className="text-xs font-bold uppercase text-primary">Booking enquiries open</p><h2 className="mt-3 text-3xl font-bold">Your trip. A little local help.</h2><p className="mt-4 text-muted-foreground">AI and human trip-planning assistance is included with every membership. Enquire before joining, or ask for help with tours and reservations throughout your stay.</p>
        <div className="mt-8 grid gap-6">{[[Compass, "Made around you", "Share your dates, interests, region and budget."], [CalendarCheck, "Tours, stays & reservations", "Get help coordinating your plans. Every booking needs provider confirmation."], [MessageCircle, "A community to discover with", "Confirmed members receive their offer book and WhatsApp concierge/community access. Invitations are not connected to this website yet."]].map(([Icon, title, copy]) => { const Symbol = Icon as typeof Compass; return <article key={String(title)} className="flex gap-4"><Symbol className="mt-1 size-6 shrink-0 text-primary" /><div><h3 className="text-xl font-bold">{String(title)}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{String(copy)}</p></div></article>; })}</div>
        <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">This form accepts enquiries, not payments or confirmed reservations. Direct WhatsApp contact and live AI chat are not connected yet.</p>
      </div><div><h2 className="mb-6 text-2xl font-bold">Send a booking enquiry</h2><EnquiryForm /></div>
    </section></main>;
}