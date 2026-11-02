import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-head";
import { faqs } from "@/lib/faqs";
export const Route = createFileRoute("/faq")({ head: () => pageHead("Frequently asked questions", "Answers about Jamaica Explorer membership, activation, coupon books, concierge assistance and the Winter 2026/27 season."), component: FAQ });
function FAQ() { return <main><PageIntro eyebrow="Good to know" title="Your questions, answered"><p>Membership, your offer book and planning your Jamaican winter.</p></PageIntro><section className="mx-auto max-w-3xl px-6 py-12"><div className="divide-y divide-border">{faqs.map(([question, answer]) => <details key={question} className="py-6"><summary className="cursor-pointer text-lg font-bold">{question}</summary><p className="mt-4 leading-relaxed text-muted-foreground">{answer}</p></details>)}</div><Button asChild variant="outline" className="mt-8"><Link to="/contact">More questions?</Link></Button></section></main>; }