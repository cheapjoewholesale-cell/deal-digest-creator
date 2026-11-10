<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep Leaflet in the lazily imported browser-only map module; shared page data must remain SSR-safe.
- Keep tour and accommodation presentation in TripSections; reuse EnquiryForm for booking and contact requests with shared Zod validation and a service-only atomic submission RPC, so requests are private and rate-limited.
- Store virtual cards privately in Cloud; expose card data only through a PIN-verifying, paid-status-checking atomic activation RPC, so clients cannot issue or activate unpaid cards.
- Hash issuance PINs with SHA-256 over normalized pass number plus colon plus PIN to match activation; never store or return plaintext PINs.
- Keep reusable membership artwork in PassArtwork so previews and activated cards share one design without implying a payment-network affiliation.
- Enforce the winter season cutoff in the atomic activation RPC as well as the shared expiry helper; late activation must never extend the season.
- Keep shared site navigation and footer in the root layout, and named content in dedicated leaf routes so each page has its own shareable URL and metadata.
- Keep offer-map and calculator interactions in OfferExplorer, shared membership presentation in MembershipOffer, and page metadata in pageHead to prevent diverging page copies.
- Keep regional offer filtering and map bounds in the SSR-safe offers module; the map and itinerary use this shared data so region choices cannot diverge.
