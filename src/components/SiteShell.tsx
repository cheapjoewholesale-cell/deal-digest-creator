import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Palmtree, ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const primary = [
  ["/explore", "Discover Jamaica"], ["/offers", "Offers & map"], ["/tours", "Tours"],
  ["/stays", "Places to stay"], ["/concierge", "Concierge"],
] as const;
const secondary = [["/about", "Our story"], ["/faq", "FAQs"], ["/contact", "Booking enquiries"], ["/privacy", "Privacy"], ["/terms", "Membership terms"]] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="relative z-30 border-b border-border bg-primary text-primary-foreground">
    <div className="border-b border-primary-foreground/15"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-6 py-2 text-xs"><span className="flex items-center gap-2"><MessageCircle className="size-4 text-secondary" />AI & human concierge included with every membership</span><Link to="/contact" onClick={() => setOpen(false)} className="flex items-center gap-1 font-bold text-secondary underline underline-offset-4">Booking enquiries open <ArrowUpRight className="size-3" /></Link></div></div>
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-4">
      <Button asChild variant="ghost" className="h-auto justify-start px-0 text-primary-foreground hover:bg-transparent hover:text-secondary">
        <Link to="/" onClick={() => setOpen(false)}><Palmtree className="text-secondary" /><span className="grid gap-1 text-left"><span className="font-display text-lg font-bold">Jamaica Explorer</span><span className="text-[10px] font-semibold uppercase text-secondary">Travel & concierge</span></span></Link>
      </Button>
      <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
        {primary.map(([to, label]) => <Button asChild variant="ghost" key={to} className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-secondary"><Link to={to} activeProps={{ className: "text-secondary underline underline-offset-8" }}>{label}</Link></Button>)}
      </nav>
      <div className="flex items-center gap-2">
        <Button asChild variant="secondary" className="hidden sm:inline-flex"><Link to="/membership">Membership <ArrowUpRight /></Link></Button>
        <Button variant="ghost" size="icon" className="xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="grid border-t border-primary-foreground/20 px-6 py-4 sm:grid-cols-2 xl:hidden">
      {[...primary, ["/membership", "Membership"], ["/activate", "Activate membership"], ...secondary].map(([to, label]) => <Button asChild variant="ghost" key={to} className="justify-start text-primary-foreground hover:bg-primary-foreground/10 hover:text-secondary"><Link to={to} onClick={() => setOpen(false)}>{label}</Link></Button>)}
    </nav>}
  </header>;
}

export function SiteFooter() {
  return <footer className="border-t border-border bg-muted">
    <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
      <div><Link to="/" className="font-display text-2xl font-bold">Jamaica Explorer</Link><p className="mt-2 text-xs font-bold uppercase text-primary">Travel & concierge</p><p className="mt-3 max-w-sm text-sm text-muted-foreground">Discover the island. Find your people. Make your Jamaican winter your own.</p><Button asChild variant="link" className="mt-3 h-auto px-0"><Link to="/contact">Plan with our concierge <ArrowUpRight /></Link></Button><p className="mt-4 text-xs font-semibold text-primary">Part proceeds support education in Jamaica.</p></div>
      <nav aria-label="Explore footer" className="grid content-start gap-1">{[...primary, ["/membership", "Membership"], ["/activate", "Activate membership"]].map(([to, label]) => <Button asChild variant="link" key={to} className="h-auto justify-start px-0 py-1"><Link to={to}>{label}</Link></Button>)}</nav>
      <nav aria-label="Information footer" className="grid content-start gap-1">{secondary.map(([to, label]) => <Button asChild variant="link" key={to} className="h-auto justify-start px-0 py-1"><Link to={to}>{label}</Link></Button>)}</nav>
    </div>
    <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 border-t border-border px-6 py-5 text-xs text-muted-foreground"><span>© 2026 Jamaica Explorer · Jamaica</span><span>Winter 2026/27 · Until 31 March 2027</span></div>
  </footer>;
}