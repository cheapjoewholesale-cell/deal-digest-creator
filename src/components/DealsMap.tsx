import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect, useRef } from "react";
import { regionBounds, type Offer, type RegionFilter } from "@/lib/offers";

const icon = (cat: string, active: boolean) =>
  L.divIcon({
    className: "",
    html: `<div class="map-pin ${active ? "map-pin-active" : ""}">${cat[0]}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });

function MapUpdates({ offers, region, active }: { offers: Offer[]; region: RegionFilter; active: string | null }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(regionBounds[region], { padding: [20, 20] });
  }, [map, region]);
  useEffect(() => {
    const selected = offers.find((o) => o.name === active);
    if (selected) map.panTo([selected.lat, selected.lng]);
  }, [map, offers, active]);
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      map.invalidateSize();
      map.fitBounds(regionBounds[region], { padding: [20, 20] });
    });
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map, region]);
  return null;
}

function DealMarker({ offer, active, onSelect }: { offer: Offer; active: boolean; onSelect: (n: string) => void }) {
  const marker = useRef<L.Marker | null>(null);
  useEffect(() => { if (active) marker.current?.openPopup(); else marker.current?.closePopup(); }, [active]);
  return <Marker ref={marker} position={[offer.lat, offer.lng]} icon={icon(offer.cat, active)} title={offer.name} alt={offer.name} eventHandlers={{ click: () => onSelect(offer.name) }}>
    <Popup><strong>{offer.name}</strong><br />{offer.deal}<br /><span>{offer.region} · Unverified sample location</span></Popup>
  </Marker>;
}

export default function DealsMap({ offers, region, active, onSelect }: { offers: Offer[]; region: RegionFilter; active: string | null; onSelect: (n: string) => void }) {
  return (
    <MapContainer center={[18.15, -77.3]} zoom={8} scrollWheelZoom={false} className="h-full w-full">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <MapUpdates offers={offers} region={region} active={active} />
      {offers.map((o) => <DealMarker key={o.name} offer={o} active={active === o.name} onSelect={onSelect} />)}
    </MapContainer>
  );
}
