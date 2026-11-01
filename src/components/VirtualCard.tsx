import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ShieldCheck } from "lucide-react";
import { PassArtwork } from "@/components/PassArtwork";
import { Button } from "@/components/ui/button";
import { activatePass } from "@/lib/virtual-pass.functions";
import { activationInput, type VirtualPassData } from "@/lib/virtual-pass";

export function VirtualCard() {
  const activate = useServerFn(activatePass);
  const [card, setCard] = useState<VirtualPassData | null>(null);
  const [number, setNumber] = useState("");
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return <section id="card" className="bg-muted py-20">
    <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2">
      <div>
        <p className="text-sm font-bold uppercase text-primary">One island. One virtual card.</p>
        <h2 className="mt-2 text-4xl font-extrabold">Activate your membership to redeem offers</h2>
        <div className="mt-8 max-w-md"><PassArtwork card={card} /></div>
        <p className="mt-5 text-sm font-bold text-primary">Winter 2026/27 · Season ends 31 March 2027</p>
        <p className="mt-4 max-w-md text-sm text-muted-foreground">Activate your membership to redeem offers — show your active card on your phone at participating businesses. Your card links to your coupon &amp; offer book, and confirmed members get AI and human concierge assistance with tours, reservations and trip planning, plus access to our WhatsApp community of verified travelers. Each offer has its own terms; admission and purchases are paid separately.</p>
      </div>
      <div className="self-center">
        <ShieldCheck className="size-8 text-primary" /><h3 className="mt-4 text-2xl font-bold">Activate or open your card</h3>
        <p className="mt-3 text-muted-foreground">Enter the pass number and private PIN supplied with your paid card. Your membership is valid until 31 March 2027, Jamaica time. Opening your card again does not extend it.</p>
        <form className="mt-6 grid gap-4" onSubmit={async (event) => {
          event.preventDefault(); setError("");
          const input = activationInput.safeParse({ number, pin });
          if (!input.success) { setError(input.error.issues[0]?.message ?? "Check your details."); return; }
          setBusy(true);
          try { const result = await activate({ data: input.data }); if (result.card) { setCard(result.card); setPin(""); } else { setError(result.error ?? "Unable to activate card."); } }
          catch { setError("Unable to connect. Please try again."); }
          finally { setBusy(false); }
        }}>
          <label className="grid gap-2 text-sm font-semibold">Pass number<input required maxLength={43} autoComplete="off" value={number} onChange={(e) => setNumber(e.target.value)} placeholder="JE-…" className="rounded-md border border-input bg-background px-3 py-3" /></label>
          <label className="grid gap-2 text-sm font-semibold">Six-digit PIN<input required type="password" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="off" value={pin} onChange={(e) => setPin(e.target.value)} className="rounded-md border border-input bg-background px-3 py-3" /></label>
          <Button disabled={busy} type="submit">{busy ? "Checking your card…" : "Activate / open card"}</Button>
          <p role="status" aria-live="polite" className={`text-sm ${error ? "text-destructive" : "text-primary"}`}>{error || (card ? `Your card is ${card.status.toLowerCase()}.` : "")}</p>
        </form>
        <p className="mt-4 text-xs text-muted-foreground">Keep your PIN private. Card sales and automatic delivery are not connected yet; this form opens issued, paid cards only.</p>
      </div>
    </div>
  </section>;
}