export type Category = "Dining" | "Attraction" | "Water" | "Tour";
export type Offer = { cat: Category; name: string; deal: string; save: number; area: string; lat: number; lng: number };

export const offers: Offer[] = [
  { cat: "Dining", name: "Seaside Jerk Shack", deal: "15% off food bill, up to 4 guests", save: 1200, area: "Main St, Ocho Rios", lat: 18.4085, lng: -77.1035 },
  { cat: "Dining", name: "Island Spice Café", deal: "Free dessert with any 2 mains", save: 900, area: "Ocho Rios Bay", lat: 18.4072, lng: -77.0985 },
  { cat: "Dining", name: "Coconut Grove Grill", deal: "15% off dinner, Mon–Thu", save: 1200, area: "St Ann coast road", lat: 18.4155, lng: -77.135 },
  { cat: "Dining", name: "Blue Mahoe Bakery", deal: "Buy 2 patties, get 1 free", save: 350, area: "Ocho Rios town", lat: 18.4048, lng: -77.1042 },
  { cat: "Attraction", name: "Falls Adventure Park", deal: "J$1,500 off adult admission", save: 1500, area: "St Ann", lat: 18.4135, lng: -77.1355 },
  { cat: "Attraction", name: "Rainforest Zip Line", deal: "10% off any canopy tour", save: 1400, area: "Ocho Rios hills", lat: 18.398, lng: -77.112 },
  { cat: "Attraction", name: "Botanical Garden Walk", deal: "2-for-1 guided walk", save: 1000, area: "St Ann", lat: 18.389, lng: -77.096 },
  { cat: "Water", name: "Reef Glass-Bottom Boat", deal: "15% off 1-hour reef tour", save: 900, area: "Ocho Rios beach", lat: 18.4108, lng: -77.1 },
  { cat: "Water", name: "Bay Kayak Rentals", deal: "Free extra hour on any rental", save: 1100, area: "Ocho Rios Bay", lat: 18.4095, lng: -77.093 },
  { cat: "Tour", name: "Explorer Signature Day", deal: "J$2,000 off our St Ann day tour", save: 2000, area: "Pickup: Ocho Rios", lat: 18.4062, lng: -77.108 },
];

export const categories: ("All" | Category)[] = ["All", "Dining", "Attraction", "Water", "Tour"];
