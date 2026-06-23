/**
 * HistoryCharts.tsx
 * ─────────────────────────────────────────────────────────────
 * Tiga grafik historis dengan filter waktu (1h / 24h / 7d):
 * 1. Riwayat CH₄
 * 2. Riwayat H₂S
 * 3. Riwayat Suhu & Kelembapan
 *
 * Data diambil dari Supabase berdasarkan filter waktu yang dipilih.
 */

"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from "recharts";
import { type HistoricalState } from "@/hooks/useHistoricalData";
import { type Translations } from "@/i18n/id";
import { THRESHOLD_CH4, THRESHOLD_H2S } from "@/lib/scoring";
import { format } from "date-fns";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

type Props = {
  historical: HistoricalState;
  t: Translations;
};

function formatTimeAxis(ts: string, filter: string): string {
  const d = new Date(ts);
  if (filter === "7d") return format(d, "dd/MM HH:mm");
  return format(d, "HH:mm");
}

function CustomTooltip({ active, payload, label, unit }: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
  unit?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-gray-900/95 p-3 shadow-xl backdrop-blur-sm">
      <p className="mb-2 text-xs font-medium text-gray-400">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-xs text-gray-300">{entry.name}:</span>
          <span className="text-xs font-bold text-white">
            {entry.value?.toFixed(2)} {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
      <h3 className="mb-4 text-sm font-semibold text-gray-300">{title}</h3>
      {children}
    </div>
  );
}

// Tombol filter waktu
function FilterButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
        active
          ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50"
          : "text-gray-400 border border-white/10 hover:border-white/30 hover:text-gray-300"
      }`}
    >
      {label}
    </button>
  );
}

export default function HistoryCharts({ historical, t }: Props) {
  const { data, isLoading, filter, setFilter } = historical;

  const chartData = data.map((r) => ({
    time: formatTimeAxis(r.created_at, filter),
    ch4: parseFloat(r.ch4_ppm?.toFixed(2) ?? "0"),
    h2s: parseFloat(r.h2s_ppm?.toFixed(3) ?? "0"),
    temperature: parseFloat(r.temperature?.toFixed(1) ?? "0"),
    humidity: parseFloat(r.humidity?.toFixed(1) ?? "0"),
  }));

  const axisStyle = { fill: "#9ca3af", fontSize: 11 };
  const gridProps = { stroke: "#ffffff10", strokeDasharray: "4 4" };

  return (
    <section className="space-y-4">
      {/* Header + Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">{t.historyCharts.title}</h2>
          <p className="text-sm text-gray-500">{t.historyCharts.subtitle}</p>
        </div>
        <div className="flex gap-2">
          <FilterButton
            active={filter === "1h"}
            label={t.historyCharts.filter1h}
            onClick={() => setFilter("1h")}
          />
          <FilterButton
            active={filter === "24h"}
            label={t.historyCharts.filter24h}
            onClick={() => setFilter("24h")}
          />
          <FilterButton
            active={filter === "7d"}
            label={t.historyCharts.filter7d}
            onClick={() => setFilter("7d")}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-10">
          <LoadingSpinner size="lg" />
          <p className="text-center text-sm text-gray-500">{t.historyCharts.loading}</p>
        </div>
      ) : chartData.length === 0 ? (
        <div className="flex h-40 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm text-gray-500">
          {t.historyCharts.noData}
        </div>
      ) : (
        <div className="grid gap-4">
          {/* ── Riwayat CH4 ──────────────────────────── */}
          <ChartCard title={t.historyCharts.ch4Title}>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="time" tick={axisStyle} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis tick={axisStyle} tickLine={false} axisLine={false} unit=" ppm" width={65} />
                <Tooltip content={<CustomTooltip unit="ppm" />} />
                <ReferenceLine
                  y={THRESHOLD_CH4}
                  stroke="#ef4444"
                  strokeDasharray="6 3"
                  label={{ value: `Batas ${THRESHOLD_CH4}`, fill: "#ef4444", fontSize: 10, position: "insideTopRight" }}
                />
                <Line
                  type="monotone"
                  dataKey="ch4"
                  name="CH₄"
                  stroke="#f97316"
                  strokeWidth={1.5}
                  dot={false}
                  activeDot={{ r: 3, fill: "#f97316" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* ── Riwayat H2S ──────────────────────────── */}
          <ChartCard title={t.historyCharts.h2sTitle}>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="time" tick={axisStyle} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis tick={axisStyle} tickLine={false} axisLine={false} unit=" ppm" width={55} />
                <Tooltip content={<CustomTooltip unit="ppm" />} />
                <ReferenceLine
                  y={THRESHOLD_H2S}
                  stroke="#ef4444"
                  strokeDasharray="6 3"
                  label={{ value: `Batas ${THRESHOLD_H2S}`, fill: "#ef4444", fontSize: 10, position: "insideTopRight" }}
                />
                <Line
                  type="monotone"
                  dataKey="h2s"
                  name="H₂S"
                  stroke="#eab308"
                  strokeWidth={1.5}
                  dot={false}
                  activeDot={{ r: 3, fill: "#eab308" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* ── Riwayat Suhu & Kelembapan ─────────────── */}
          <ChartCard title={t.historyCharts.tempHumTitle}>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="time" tick={axisStyle} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis tick={axisStyle} tickLine={false} axisLine={false} width={45} />
                <Tooltip content={<CustomTooltip unit="" />} />
                <Legend wrapperStyle={{ fontSize: "11px", color: "#9ca3af", paddingTop: "8px" }} />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  name={t.realtimeCharts.temperature}
                  stroke="#ef4444"
                  strokeWidth={1.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="humidity"
                  name={t.realtimeCharts.humidity}
                  stroke="#3b82f6"
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      )}
    </section>
  );
}
