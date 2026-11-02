import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-head";
import { PageIntro } from "@/components/PageIntro";
import coast from "@/assets/places-to-stay.jpg";
import nature from "@/assets/custom-tours.jpg";

export const Route = createFileRoute("/explore")({ head: () => pageHead("Discover Jamaica", "Explore Jamaica region by region, from Kingston and the Blue Mountains to Negril, Portland and the south coast."), component: Explore });
const regions = [
  { name: "Kingston & Blue Mountains", mood: "Culture", image: nature, copy: "Music, food and city life, with mountain landscapes beyond the capital.", ideas: "Build time for culture and food in Kingston, then plan a separate mountain day. Confirm journey times and transport before setting out." },
  { name: "Montego Bay", mood: "Coast", image: coast, copy: "A north-coast base for beach days and exploring farther afield.", ideas: "Balance days by the sea with local dining and guided excursions. Compare airport transfers and the location of your stay." },
  { name: "Negril", mood: "Coast", image: coast, copy: "Beach time, sunsets and an unhurried western escape.", ideas: "Leave space for a slow beach day and sunset views. Check whether your accommodation is beachside or along the cliffs." },
  { name: "Ocho Rios & St Ann", mood: "Nature", image: nature, copy: "Waterfalls, garden walks and north-coast adventures.", ideas: "Choose your activity level and check admission, footwear requirements and transport. Existing map offers in this area are illustrative only." },
  { name: "Portland", mood: "Nature", image: nature, copy: "Green landscapes, coastal scenery and a quieter eastern rhythm.", ideas: "Plan a nature-led stay with realistic travel time between stops. Confirm guides, access and swimming conditions locally." },
  { name: "South coast", mood: "Coast", image: coast, copy: "Coastal communities and a different pace of island life.", ideas: "Make time for the journey as well as the destination. Confirm your transport and stay location before building a day-by-day plan." },
];
function Explore() {
  const [filter, setFilter] = useState("All");
  return <main><PageIntro eyebrow="One island. Many possibilities." title="Discover Jamaica"><p>Let curiosity lead — from city culture to mountain air and days beside the Caribbean.</p></PageIntro>
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 flex flex-wrap gap-2" aria-label="Discovery interests">{["All", "Coast", "Nature", "Culture"].map(item => <Button key={item} variant={filter === item ? "default" : "outline"} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</Button>)}</div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{regions.filter(region => filter === "All" || region.mood === filter).map(region => <article key={region.name} className="overflow-hidden rounded-lg border border-border bg-card">
        <img src={region.image} alt={region.mood === "Nature" || region.mood === "Culture" ? "Illustrative tropical landscape" : "Illustrative Caribbean coast"} className="aspect-[3/2] w-full object-cover" loading="lazy" />
        <div className="p-6"><p className="flex items-center gap-2 text-xs font-bold uppercase text-primary"><MapPin className="size-4" />{region.mood}</p><h2 className="mt-3 text-2xl font-bold">{region.name}</h2><p className="mt-3 text-sm text-muted-foreground">{region.copy}</p><details className="mt-4 border-t border-border pt-4"><summary className="cursor-pointer text-sm font-semibold text-primary">Plan a visit</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{region.ideas}</p><Button asChild variant="link" className="mt-3 px-0"><Link to="/concierge">Concierge assistance <ArrowUpRight /></Link></Button></details></div>
      </article>)}</div><p className="mt-6 text-xs text-muted-foreground">Images are illustrative, not verified photographs of these destinations or properties.</p>
    </section>
  </main>;
}