"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { type SensorReading } from "@/lib/supabaseClient";
import { type Translations } from "@/i18n/id";

// Memperbaiki default marker path pada Leaflet di lingkungan React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Komponen utilitas untuk memusatkan peta ke marker setiap kali koordinat berubah
function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

type Props = {
  latest: SensorReading | null;
  t: Translations;
};

export default function DeviceMap({ latest, t }: Props) {
  // Koordinat valid jika ada dan gps_valid bernilai true, namun di ESP jika gagal biasanya gps_valid false dan nilai koordinat 0.0
  const isZeroCoord = latest?.latitude === 0 && latest?.longitude === 0;
  const hasValidGps = latest?.gps_valid && latest?.latitude !== null && latest?.longitude !== null && !isZeroCoord;
  
  const lat = latest?.latitude ?? -6.2088; // Default to Jakarta if null
  const lng = latest?.longitude ?? 106.8456;

  // Jika GPS tidak valid atau baru mencari
  if (!latest || !hasValidGps) {
    return (
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-white">{t.map.title}</h2>
          <p className="text-sm text-gray-500">{t.map.subtitle}</p>
        </div>
        <div className="flex h-[300px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/20">
             <div className="absolute h-full w-full animate-ping rounded-full bg-cyan-400 opacity-20"></div>
             <svg className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
               <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.242-4.243a8 8 0 1111.314 0z" />
               <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
             </svg>
          </div>
          <p className="text-sm font-medium text-gray-400">
             {!latest ? t.map.noData : t.map.searching}
          </p>
        </div>
      </section>
    );
  }

  const position: [number, number] = [lat, lng];
  const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">{t.map.title}</h2>
          <p className="text-sm text-gray-500">{t.map.subtitle}</p>
        </div>
        <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-2">
           <div className="flex flex-col">
             <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500">{t.map.latitude}</span>
             <span className="font-mono text-sm text-gray-300">{lat.toFixed(6)}</span>
           </div>
           <div className="h-6 w-px bg-white/10"></div>
           <div className="flex flex-col">
             <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500">{t.map.longitude}</span>
             <span className="font-mono text-sm text-gray-300">{lng.toFixed(6)}</span>
           </div>
        </div>
      </div>

      <div className="relative h-[350px] w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl z-0">
        <MapContainer center={position} zoom={16} scrollWheelZoom={false} className="h-full w-full z-0">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            className="map-tiles"
          />
          <Marker position={position}>
            <Popup className="custom-popup">
               <div className="flex flex-col gap-2 p-1">
                 <div className="flex items-center gap-2">
                   <div className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/20">
                     <span className="text-xs font-bold text-cyan-600">TPA</span>
                   </div>
                   <span className="font-semibold text-gray-900">TPA_01</span>
                 </div>
                 <a 
                   href={gmapsUrl} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="mt-1 text-xs text-blue-600 hover:underline"
                 >
                   {t.map.viewOnMaps} ↗
                 </a>
               </div>
            </Popup>
          </Marker>
          <ChangeView center={position} />
        </MapContainer>
      </div>
    </section>
  );
}
