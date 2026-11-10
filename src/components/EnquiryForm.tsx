import { useState, useId } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send, LoaderCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { enquirySchema, enquiryTypes, type EnquiryInput } from "@/lib/enquiries";
import { submitEnquiry } from "@/lib/enquiries.functions";

const inputClass = "w-full min-w-0 rounded-md border border-input bg-background px-3 py-3 text-sm font-normal text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const regions = ["Not decided yet", "Kingston & Blue Mountains", "Montego Bay", "Negril", "Ocho Rios & St Ann", "Portland / Port Antonio", "South Coast", "Multiple regions"];

export function EnquiryForm({ kind = "Trip planning", interest = "" }: { kind?: EnquiryInput["kind"]; interest?: string }) {
  const id = useId();
  const send = useServerFn(submitEnquiry);
  const [values, setValues] = useState({ name: "", email: "", phone: "", kind, arrival: "", departure: "", guests: "1", region: regions[0], message: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState("");
  const [failure, setFailure] = useState("");
  const update = (key: keyof typeof values, value: string | boolean) => { setValues(current => ({ ...current, [key]: value })); setErrors(current => ({ ...current, [key]: "" })); setFailure(""); };
  const errorFor = (key: string) => errors[key] ? <span id={`${id}-${key}-error`} className="text-xs font-normal text-destructive">{errors[key]}</span> : null;
  const fieldProps = (key: string) => ({ "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined });

  if (reference) return <div role="status" className="space-y-5 border-t border-border py-8">
    <CheckCircle2 className="size-10 text-primary" />
    <h3 className="text-3xl font-bold">Enquiry received</h3>
    <p className="text-muted-foreground">Thank you, {values.name}. Your request has been saved for the Jamaica Explorer team to review. This is not a confirmed booking; availability and prices still need confirmation.</p>
    <p className="break-all text-sm"><span className="font-semibold">Reference:</span> {reference}</p>
    <p className="text-sm text-muted-foreground">No payment has been taken. Please keep your reference; an automatic email is not sent.</p>
    <Button variant="outline" onClick={() => { setReference(""); setValues(current => ({ ...current, message: "", consent: false })); }}>Send another enquiry <ArrowRight /></Button>
  </div>;

  return <form noValidate className="grid gap-5" onSubmit={async event => {
    event.preventDefault();
    if (pending) return;
    const result = enquirySchema.safeParse({ ...values, interest, guests: Number(values.guests) });
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) { const key = String(issue.path[0]); if (!nextErrors[key]) nextErrors[key] = issue.message; }
      setErrors(nextErrors); setFailure("Please check the highlighted fields."); return;
    }
    setPending(true); setFailure("");
    try {
      const response = await send({ data: result.data });
      if (response.id) setReference(response.id);
      else setFailure(response.error || "Unable to save your enquiry. Please try again.");
    } catch { setFailure("Unable to save your enquiry. Please try again shortly."); }
    finally { setPending(false); }
  }}>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-semibold">Your name *<input autoComplete="name" maxLength={100} value={values.name} onChange={event => update("name", event.target.value)} className={inputClass} {...fieldProps("name")} />{errorFor("name")}</label>
      <label className="grid gap-2 text-sm font-semibold">Email address *<input type="email" autoComplete="email" maxLength={254} value={values.email} onChange={event => update("email", event.target.value)} className={inputClass} {...fieldProps("email")} />{errorFor("email")}</label>
      <label className="grid gap-2 text-sm font-semibold">Phone / WhatsApp (optional)<input type="tel" autoComplete="tel" maxLength={30} value={values.phone} onChange={event => update("phone", event.target.value)} className={inputClass} placeholder="Include country code" {...fieldProps("phone")} />{errorFor("phone")}</label>
      <label className="grid gap-2 text-sm font-semibold">Enquiry about<select value={values.kind} onChange={event => update("kind", event.target.value)} className={inputClass}>{enquiryTypes.map(type => <option key={type}>{type}</option>)}</select></label>
    </div>
    {interest && <p className="text-sm font-semibold text-primary">Your interest: {interest}</p>}
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-semibold">Arrival (optional)<input type="date" value={values.arrival} onChange={event => update("arrival", event.target.value)} className={inputClass} {...fieldProps("arrival")} />{errorFor("arrival")}</label>
      <label className="grid gap-2 text-sm font-semibold">Departure (optional)<input type="date" value={values.departure} onChange={event => update("departure", event.target.value)} className={inputClass} {...fieldProps("departure")} />{errorFor("departure")}</label>
      <label className="grid gap-2 text-sm font-semibold">Number of guests *<input type="number" min={1} max={100} value={values.guests} onChange={event => update("guests", event.target.value)} className={inputClass} {...fieldProps("guests")} />{errorFor("guests")}</label>
      <label className="grid gap-2 text-sm font-semibold">Where in Jamaica?<select value={values.region} onChange={event => update("region", event.target.value)} className={inputClass}>{regions.map(region => <option key={region}>{region}</option>)}</select></label>
    </div>
    <label className="grid gap-2 text-sm font-semibold">Your request *<textarea rows={4} maxLength={3000} value={values.message} onChange={event => update("message", event.target.value)} placeholder="Tell us about your plans, interests and budget." className={inputClass} {...fieldProps("message")} />{errorFor("message")}</label>
    <label className="hidden" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={values.website} onChange={event => update("website", event.target.value)} /></label>
    <div><label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={values.consent} onChange={event => update("consent", event.target.checked)} className="mt-1 size-4 shrink-0 accent-primary" {...fieldProps("consent")} /><span>I agree to Jamaica Explorer storing my enquiry and contacting me about this request. <Link to="/privacy" className="font-semibold text-primary underline">Privacy information</Link></span></label>{errorFor("consent")}</div>
    {failure && <p role="alert" className="text-sm text-destructive">{failure}</p>}
    <Button type="submit" disabled={pending} className="h-12 gap-3">{pending ? <LoaderCircle className="animate-spin" /> : <Send />}{pending ? "Sending enquiry…" : "Send enquiry"}</Button>
    <p className="text-xs leading-relaxed text-muted-foreground">An enquiry is not a reservation. No payment or PIN is needed. Please do not include sensitive payment details.</p>
  </form>;
}