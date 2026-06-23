/**
 * SensorStatusBadge.tsx
 * ─────────────────────────────────────────────────────────────
 * Menampilkan status Online/Offline sensor berdasarkan timestamp
 * data terakhir yang diterima. Offline jika > 90 detik tidak ada data.
 */

"use client";

import { useState, useEffect } from "react";
import { isSensorOnline } from "@/lib/scoring";
import { type Translations } from "@/i18n/id";
import { type SensorReading } from "@/lib/supabaseClient";
import { format } from "date-fns";
import { id as idLocale, enUS } from "date-fns/locale";

type Props = {
  latest: SensorReading | null;
  t: Translations;
  lang: "id" | "en";
};

export default function SensorStatusBadge({ latest, t, lang }: Props) {
  const [online, setOnline] = useState(false);

  // Periksa status online setiap 10 detik
  useEffect(() => {
    const check = () => setOnline(isSensorOnline(latest?.created_at ?? null));
    check();
    const interval = setInterval(check, 10_000);
    return () => clearInterval(interval);
  }, [latest?.created_at]);

  const locale = lang === "id" ? idLocale : enUS;
  const lastUpdateStr = latest?.created_at
    ? format(new Date(latest.created_at), "dd MMM yyyy, HH:mm:ss", { locale })
    : t.sensor.noData;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
      {/* Device Info */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
            {t.sensor.deviceId}
          </span>
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-mono font-semibold text-cyan-400">
            TPA_01
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{t.sensor.lastUpdate}: {lastUpdateStr}</span>
        </div>
      </div>

      {/* Online/Offline Badge */}
      <div
        className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
          online
            ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
            : "border-red-500/50 bg-red-500/10 text-red-400"
        }`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            online ? "animate-pulse bg-emerald-400" : "bg-red-400"
          }`}
        />
        {online ? t.sensor.online : t.sensor.offline}
      </div>
    </div>
  );
}
