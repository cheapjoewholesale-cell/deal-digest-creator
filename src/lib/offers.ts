export type Category = "Dining" | "Attraction" | "Water" | "Tour";
export const regions = ["Kingston & Blue Mountains", "Montego Bay", "Negril", "Ocho Rios & St Ann", "Portland / Port Antonio", "South Coast"] as const;
export type Region = typeof regions[number];
export type RegionFilter = "All Jamaica" | Region;
export type CategoryFilter = "All" | Category;
export type Offer = { cat: Category; name: string; deal: string; save: number; area: string; region: Region; lat: number; lng: number };
export const regionBounds: Record<RegionFilter, [[number, number], [number, number]]> = {
  "All Jamaica": [[17.7, -78.4], [18.6, -76.15]],
  "Kingston & Blue Mountains": [[17.92, -76.88], [18.15, -76.5]],
  "Montego Bay": [[18.35, -78.02], [18.55, -77.8]],
  "Negril": [[18.23, -78.4], [18.4, -78.22]],
  "Ocho Rios & St Ann": [[18.3, -77.3], [18.5, -77.0]],
  "Portland / Port Antonio": [[18.05, -76.6], [18.25, -76.25]],
  "South Coast": [[17.75, -77.95], [18.13, -77.5]],
};

export const offers: Offer[] = [
  { cat: "Dining", name: "Seaside Jerk Shack", deal: "15% off food bill, up to 4 guests", save: 1200, area: "Main St, Ocho Rios", region: "Ocho Rios & St Ann", lat: 18.4085, lng: -77.1035 },
  { cat: "Dining", name: "Island Spice Café", deal: "Free dessert with any 2 mains", save: 900, area: "Ocho Rios Bay", region: "Ocho Rios & St Ann", lat: 18.4072, lng: -77.0985 },
  { cat: "Dining", name: "Coconut Grove Grill", deal: "15% off dinner, Mon–Thu", save: 1200, area: "St Ann coast road", region: "Ocho Rios & St Ann", lat: 18.4155, lng: -77.135 },
  { cat: "Dining", name: "Blue Mahoe Bakery", deal: "Buy 2 patties, get 1 free", save: 350, area: "Ocho Rios town", region: "Ocho Rios & St Ann", lat: 18.4048, lng: -77.1042 },
  { cat: "Attraction", name: "Falls Adventure Park", deal: "J$1,500 off adult admission", save: 1500, area: "St Ann", region: "Ocho Rios & St Ann", lat: 18.4135, lng: -77.1355 },
  { cat: "Attraction", name: "Rainforest Zip Line", deal: "10% off any canopy tour", save: 1400, area: "Ocho Rios hills", region: "Ocho Rios & St Ann", lat: 18.398, lng: -77.112 },
  { cat: "Attraction", name: "Botanical Garden Walk", deal: "2-for-1 guided walk", save: 1000, area: "St Ann", region: "Ocho Rios & St Ann", lat: 18.389, lng: -77.096 },
  { cat: "Water", name: "Reef Glass-Bottom Boat", deal: "15% off 1-hour reef tour", save: 900, area: "Ocho Rios beach", region: "Ocho Rios & St Ann", lat: 18.4108, lng: -77.1 },
  { cat: "Water", name: "Bay Kayak Rentals", deal: "Free extra hour on any rental", save: 1100, area: "Ocho Rios Bay", region: "Ocho Rios & St Ann", lat: 18.4095, lng: -77.093 },
  { cat: "Tour", name: "Explorer Signature Day", deal: "J$2,000 off a St Ann day tour", save: 2000, area: "Pickup: Ocho Rios", region: "Ocho Rios & St Ann", lat: 18.4062, lng: -77.108 },
  { cat: "Dining", name: "Kingston Food Trail", deal: "Sample offer: J$1,000 off a tasting experience", save: 1000, area: "Kingston", region: "Kingston & Blue Mountains", lat: 18.012, lng: -76.794 },
  { cat: "Attraction", name: "Blue Mountains Coffee Visit", deal: "Sample offer: 10% off a guided coffee visit", save: 1200, area: "Blue Mountains", region: "Kingston & Blue Mountains", lat: 18.071, lng: -76.66 },
  { cat: "Tour", name: "Kingston Culture Day", deal: "Sample offer: J$1,500 off a guided city day", save: 1500, area: "Kingston", region: "Kingston & Blue Mountains", lat: 17.976, lng: -76.791 },
  { cat: "Dining", name: "Montego Bay Island Flavours", deal: "Sample offer: 15% off a dining experience", save: 1200, area: "Montego Bay", region: "Montego Bay", lat: 18.476, lng: -77.923 },
  { cat: "Water", name: "Montego Bay Reef Escape", deal: "Sample offer: J$1,200 off a snorkelling trip", save: 1200, area: "Montego Bay coast", region: "Montego Bay", lat: 18.492, lng: -77.933 },
  { cat: "Tour", name: "Montego Bay Local Discovery", deal: "Sample offer: 10% off a guided local tour", save: 1500, area: "Montego Bay", region: "Montego Bay", lat: 18.465, lng: -77.906 },
  { cat: "Dining", name: "Negril Sunset Dining", deal: "Sample offer: 15% off dinner for two", save: 1400, area: "Negril West End", region: "Negril", lat: 18.264, lng: -78.365 },
  { cat: "Water", name: "Negril Coastal Paddle", deal: "Sample offer: an extra hour with a paddle rental", save: 1000, area: "Negril beach", region: "Negril", lat: 18.311, lng: -78.338 },
  { cat: "Tour", name: "Negril Beach & Cliffs Day", deal: "Sample offer: J$1,500 off a guided coastal day", save: 1500, area: "Negril", region: "Negril", lat: 18.282, lng: -78.348 },
  { cat: "Dining", name: "Portland Jerk & Flavours", deal: "Sample offer: J$900 off a food tasting", save: 900, area: "Boston Bay area", region: "Portland / Port Antonio", lat: 18.158, lng: -76.358 },
  { cat: "Water", name: "Portland Lagoon Discovery", deal: "Sample offer: 10% off a guided water experience", save: 1100, area: "Port Antonio coast", region: "Portland / Port Antonio", lat: 18.174, lng: -76.388 },
  { cat: "Attraction", name: "Portland Nature Walk", deal: "Sample offer: J$1,000 off a guided nature walk", save: 1000, area: "Portland", region: "Portland / Port Antonio", lat: 18.12, lng: -76.441 },
  { cat: "Dining", name: "South Coast Seafood Table", deal: "Sample offer: 15% off a seafood lunch", save: 1200, area: "Treasure Beach", region: "South Coast", lat: 17.883, lng: -77.763 },
  { cat: "Water", name: "Black River Wildlife Cruise", deal: "Sample offer: J$1,000 off a guided river trip", save: 1000, area: "Black River", region: "South Coast", lat: 18.028, lng: -77.849 },
  { cat: "Tour", name: "South Coast Village Day", deal: "Sample offer: J$1,500 off a guided village day", save: 1500, area: "South Coast", region: "South Coast", lat: 17.902, lng: -77.724 },
];

export const categories: ("All" | Category)[] = ["All", "Dining", "Attraction", "Water", "Tour"];

export function filterOffers(region: RegionFilter, category: CategoryFilter): Offer[] {
  return offers.filter(o => (region === "All Jamaica" || o.region === region) && (category === "All" || o.cat === category));
}
