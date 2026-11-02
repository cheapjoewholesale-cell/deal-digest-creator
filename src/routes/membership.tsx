import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { PageIntro } from "@/components/PageIntro";
import { MembershipOffer } from "@/components/MembershipOffer";
export const Route = createFileRoute("/membership")({ head: () => pageHead('Winter membership', 'Discover Winter 2026/27 membership, the virtual card, coupon book, concierge and traveler community.'), component: Page });
function Page() { return <main><PageIntro eyebrow="Winter 2026/27" title="Your Jamaica Explorer membership"><p>One membership for island discoveries, AI and human trip-planning assistance, and a community of verified travelers. Valid until 31 March 2027.</p></PageIntro><MembershipOffer /></main>; }
