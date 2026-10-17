import { Palmtree, Wifi } from "lucide-react";
import type { VirtualPassData } from "@/lib/virtual-pass";

export function PassArtwork({ card, compact = false }: { card?: VirtualPassData | null; compact?: boolean }) {
  return <div className={`explorer-card ${compact ? "explorer-card-compact" : ""}`} aria-label="Jamaica Explorer Winter membership card">
    <div className="card-guilloche" aria-hidden="true" />
    <div className="relative flex items-start justify-between gap-3">
      <div><p className="card-eyebrow">Jamaica Explorer</p><p className="card-edition">WINTER PRIVILEGES</p></div>
      <Wifi className="size-6 rotate-90 text-card-gold" aria-hidden="true" />
    </div>
    <div className="relative flex items-center justify-between gap-3">
      <div className="card-chip" aria-hidden="true"><span /><span /><span /></div>
      <div className="card-seal" aria-hidden="true"><Palmtree /><span>JAMAICA</span></div>
      <span className="card-season">2026<br />2027</span>
    </div>
    <div className="relative">
      <p className="card-number">{card?.pass_number ?? "JE–••••–••••"}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <div><p className="card-label">{card ? card.status : "PREVIEW · NOT VALID"}</p><p className="card-holder">{card?.holder_name ?? "YOUR NAME"}</p></div>
        <div className="text-right"><p className="card-label">{card ? "VALID UNTIL" : "SEASON ENDS"}</p><p className="card-date">{card ? new Date(card.expires_at).toLocaleDateString("en-GB", { timeZone: "America/Jamaica" }) : "31 MAR 2027"}</p></div>
      </div>
      <p className="card-disclaimer">VIRTUAL MEMBERSHIP · NOT A PAYMENT CARD</p>
    </div>
  </div>;
}