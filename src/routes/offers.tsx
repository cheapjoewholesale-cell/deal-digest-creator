import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { PageIntro } from "@/components/PageIntro";
import { OfferExplorer } from "@/components/OfferExplorer";
export const Route = createFileRoute("/offers")({ head: () => pageHead('Offers & island map', 'Browse illustrative dining, adventure and tour offers on the Jamaica map and plan your itinerary.'), component: Page });
function Page() { return <main><PageIntro eyebrow="Member discoveries" title="Offers & island map"><p>Find inspiration for your stay. Activate your membership to redeem confirmed partner offers.</p></PageIntro><OfferExplorer /></main>; }
