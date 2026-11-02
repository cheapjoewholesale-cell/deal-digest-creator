import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/contact")({ head: () => pageHead("Contact & enquiries", "Prepare a Jamaica Explorer membership, concierge or partnership enquiry. Contact details will be available when connected."), component: Contact });
function Contact() {
  const [subject, setSubject] = useState("Membership question");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  return <main><PageIntro eyebrow="Let’s talk Jamaica" title="Contact & enquiries"><p>Membership questions, travel plans or interested in becoming a partner? Prepare your enquiry here.</p></PageIntro><section className="mx-auto grid max-w-6xl gap-12 px-6 py-12 md:grid-cols-2"><div><h2 className="text-3xl font-bold">We’re getting connected</h2><p className="mt-4 text-muted-foreground">Our public email, WhatsApp number and community invitation are not connected yet. Messages on this page are not sent; you can save a copy for later.</p><p className="mt-4 text-sm text-muted-foreground">For an issued card, keep your pass number and PIN private. Never include your PIN or payment details in an enquiry.</p></div><form className="grid gap-5" onSubmit={async event => { event.preventDefault(); try { await navigator.clipboard.writeText(`Jamaica Explorer — ${subject}\n${message}`); setStatus("Enquiry copied, not sent."); } catch { setStatus("Could not copy. Select your message and copy it manually."); } }}>
    <label className="grid gap-2 text-sm font-semibold">Enquiry about<select value={subject} onChange={event => { setSubject(event.target.value); setStatus(""); }} className="rounded-md border border-input bg-background p-3">{["Membership question", "Trip planning", "Partner with us", "Education initiative", "Other question"].map(option => <option key={option}>{option}</option>)}</select></label>
    <label className="grid gap-2 text-sm font-semibold">Your message<textarea required rows={6} value={message} onChange={event => { setMessage(event.target.value); setStatus(""); }} className="rounded-md border border-input bg-background p-3 font-normal" /></label>
    <Button type="submit">{status.startsWith("Enquiry copied") ? <Check /> : <Copy />}Copy enquiry</Button><p role="status" className="text-sm text-muted-foreground">{status}</p>
  </form></section></main>;
}