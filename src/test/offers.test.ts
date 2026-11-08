import { describe, expect, it } from "vitest";
import { filterOffers, offers, regions, regionBounds } from "@/lib/offers";

describe("Jamaica-wide sample offer filtering", () => {
  it.each(regions)("includes samples within the map bounds for %s", region => {
    const samples = filterOffers(region, "All");
    const [southWest, northEast] = regionBounds[region];
    expect(samples.length).toBeGreaterThan(0);
    for (const offer of samples) {
      expect(offer.region).toBe(region);
      expect(offer.lat).toBeGreaterThanOrEqual(southWest[0]);
      expect(offer.lat).toBeLessThanOrEqual(northEast[0]);
      expect(offer.lng).toBeGreaterThanOrEqual(southWest[1]);
      expect(offer.lng).toBeLessThanOrEqual(northEast[1]);
    }
  });
  it("combines a Negril region selection with Water category", () => {
    expect(filterOffers("Negril", "Water").map(o => o.name)).toEqual(["Negril Coastal Paddle"]);
  });
  it("returns no offers for a region without that category", () => {
    expect(filterOffers("Kingston & Blue Mountains", "Water")).toEqual([]);
  });
  it("restores every sample when both filters are cleared", () => {
    expect(filterOffers("All Jamaica", "All")).toEqual(offers);
  });
});