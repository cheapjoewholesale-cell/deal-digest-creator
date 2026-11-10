import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { PageIntro } from "@/components/PageIntro";
import { TripSections } from "@/components/TripSections";
export const Route = createFileRoute("/stays")({ head: () => pageHead('Places to stay', 'Explore Jamaica accommodation styles and send a stay enquiry with concierge assistance for your island visit.'), component: Page });
function Page() { return <main><PageIntro eyebrow="Your island base" title="Stay a little closer to Jamaica"><p>From a lively coastal base to a quieter retreat, make room for the kind of stay you want.</p></PageIntro><TripSections only="stays" /></main>; }
