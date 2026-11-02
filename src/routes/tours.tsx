import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { PageIntro } from "@/components/PageIntro";
import { TripSections } from "@/components/TripSections";
export const Route = createFileRoute("/tours")({ head: () => pageHead('Custom tours', 'Plan a custom Jamaica tour around waterfalls, local food, culture and coast with concierge assistance.'), component: Page });
function Page() { return <main><PageIntro eyebrow="Made for your group" title="See Jamaica your way"><p>Tell us the places, flavours and pace you love. Membership includes planning assistance; tour costs are paid separately.</p></PageIntro><TripSections only="tours" /></main>; }
