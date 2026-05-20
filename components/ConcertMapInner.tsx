"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import type { CityMarker } from "@/components/ConcertMap";
import { formatConcertPopup } from "@/components/ConcertMap";

import "leaflet/dist/leaflet.css";

const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function countIcon(count: number) {
  return L.divIcon({
    className: "",
    html: `<span style="background:oklch(var(--p));color:oklch(var(--pc));border-radius:9999px;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:12px;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,.3)">${count}</span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

export default function ConcertMapInner({ markers }: { markers: CityMarker[] }) {
  useEffect(() => {
    L.Marker.prototype.options.icon = DefaultIcon;
  }, []);

  const center =
    markers.length > 0
      ? ([markers[0].lat, markers[0].lng] as [number, number])
      : ([39.8283, -98.5795] as [number, number]);

  const zoom = markers.length === 1 ? 8 : 4;

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      scrollWheelZoom
      className="w-full h-[400px] md:h-[500px] rounded-2xl z-0 border border-base-300/80"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {markers.map((m) => (
        <Marker
          key={m.key}
          position={[m.lat, m.lng]}
          icon={m.concerts.length > 1 ? countIcon(m.concerts.length) : DefaultIcon}
        >
          <Popup>
            <div className="text-sm min-w-[10rem]">
              <p className="font-bold">{m.label}</p>
              <p className="text-xs opacity-70 mb-2">
                {m.concerts.length} show{m.concerts.length === 1 ? "" : "s"}
              </p>
              <ul className="space-y-1 max-h-40 overflow-y-auto">
                {m.concerts.map((c) => (
                  <li key={c.id} className="text-xs border-t pt-1">
                    {formatConcertPopup(c)}
                  </li>
                ))}
              </ul>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
