/**
 * StatusCard.tsx
 * ─────────────────────────────────────────────────────────────
 * Kartu statistik yang menampilkan:
 * - Nilai rata-rata CH₄, H₂S, Suhu, Kelembapan
 * - Status skor & label kualitas udara terkini
 * - Ikon kontekstual per parameter
 */

"use client";

import { type Averages } from "@/hooks/useHistoricalData";
import { type SensorReading } from "@/lib/supabaseClient";
import { getStatusColor } from "@/lib/scoring";
import { type Translations } from "@/i18n/id";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

type Props = {
  averages: Averages;
  latest: SensorReading | null;
  isLoading: boolean;
  t: Translations;
};

type StatCardItemProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  color: string;
  subtext?: string;
};

function StatCardItem({ icon, label, value, unit, color, subtext }: StatCardItemProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border bg-white/5 p-5 backdrop-blur-sm transition-all hover:bg-white/8 ${color}`}>
      {/* Gradient background decoration */}
      <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-current opacity-5" />

      <div className="relative flex items-start justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
            {label}
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tabular-nums text-white">
              {value}
            </span>
            <span className="text-sm font-medium text-gray-400">{unit}</span>
          </div>
          {subtext && (
            <span className="text-xs text-gray-500">{subtext}</span>
          )}
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-current/10 ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function StatusCard({ averages, latest, isLoading, t }: Props) {
  const statusColors = getStatusColor(latest?.status ?? "SAFE");
  const statusLabel = t.score[latest?.status as keyof typeof t.score] ?? latest?.status ?? "—";

  return (
    <section className="space-y-4">
      {/* Header + Status Badge */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">{t.stats.title}</h2>
          <p className="text-sm text-gray-500">
            {isLoading ? t.stats.loading : `${averages.count} ${t.stats.dataPoints}`}
          </p>
        </div>

        {/* Status Badge */}
        {latest && (
          <div
            className={`flex items-center gap-3 rounded-xl border p-3 backdrop-blur-md ${statusColors.bg} ${statusColors.border} ${statusColors.shadow}`}
          >
            <div className="text-center">
              <div className="text-xs text-gray-400">{t.score.current}</div>
              <div className={`text-xl font-black ${statusColors.text}`}>
                {statusLabel}
              </div>
            </div>
            <div className="border-l border-white/10 pl-3 text-center">
              <div className="text-xs text-gray-400">{t.score.score}</div>
              <div className={`text-xl font-black ${statusColors.text}`}>
                {latest.score}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Grid Kartu Statistik */}
      {isLoading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {/* CH4 */}
          <StatCardItem
            color="border-orange-500/30 text-orange-400"
            icon={
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
              </svg>
            }
            label={t.stats.avgCH4}
            value={averages.ch4.toFixed(1)}
            unit="ppm"
            subtext="Metana (CH₄)"
          />

          {/* H2S */}
          <StatCardItem
            color="border-yellow-500/30 text-yellow-400"
            icon={
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            }
            label={t.stats.avgH2S}
            value={averages.h2s.toFixed(2)}
            unit="ppm"
            subtext="Hidrogen Sulfida (H₂S)"
          />

          {/* Suhu */}
          <StatCardItem
            color="border-red-500/30 text-red-400"
            icon={
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
            }
            label={t.stats.avgTemp}
            value={averages.temperature.toFixed(1)}
            unit="°C"
            subtext="Suhu Udara"
          />

          {/* Kelembapan */}
          <StatCardItem
            color="border-blue-500/30 text-blue-400"
            icon={
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
            }
            label={t.stats.avgHumidity}
            value={averages.humidity.toFixed(1)}
            unit="%"
            subtext="Kelembapan Relatif"
          />
        </div>
      )}
    </section>
  );
}
