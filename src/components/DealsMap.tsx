import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { Offer } from "@/lib/offers";

const icon = (cat: string, active: boolean) =>
  L.divIcon({
    className: "",
    html: `<div class="map-pin ${active ? "map-pin-active" : ""}">${cat[0]}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });

export default function DealsMap({ offers, active, onSelect }: { offers: Offer[]; active: string | null; onSelect: (n: string) => void }) {
  return (
    <MapContainer center={[18.405, -77.11]} zoom={13} scrollWheelZoom={false} className="h-full w-full">
      <TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
      {offers.map((o) => (
        <Marker key={o.name} position={[o.lat, o.lng]} icon={icon(o.cat, active === o.name)} eventHandlers={{ click: () => onSelect(o.name) }}>
          <Popup>
            <strong>{o.name}</strong>
            <br />
            {o.deal}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
