import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { PageIntro } from "@/components/PageIntro";
import { VirtualCard } from "@/components/VirtualCard";
export const Route = createFileRoute("/activate")({ head: () => pageHead('Activate your membership', 'Activate or open an issued paid Jamaica Explorer membership card using your private pass number and PIN.'), component: Page });
function Page() { return <main><PageIntro eyebrow="Already a member?" title="Your next adventure starts here"><p>Activate your membership to redeem offers. Have your issued pass number and private PIN ready.</p></PageIntro><VirtualCard /></main>; }
