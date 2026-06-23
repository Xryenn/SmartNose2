/**
 * RealtimeCharts.tsx
 * ─────────────────────────────────────────────────────────────
 * Tiga grafik realtime yang diupdate otomatis saat data baru masuk:
 * 1. Grafik CH₄ (garis + area)
 * 2. Grafik H₂S (garis + area)
 * 3. Grafik gabungan Suhu & Kelembapan
 *
 * Menggunakan Recharts dengan CustomTooltip yang bersih.
 * Responsive via ResponsiveContainer.
 */

"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from "recharts";
import { type SensorReading } from "@/lib/supabaseClient";
import { type Translations } from "@/i18n/id";
import { THRESHOLD_CH4, THRESHOLD_H2S } from "@/lib/scoring";
import { format } from "date-fns";

type Props = {
  readings: SensorReading[];
  t: Translations;
};

// Format timestamp untuk label sumbu X
function formatTime(ts: string): string {
  return format(new Date(ts), "HH:mm:ss");
}

// Custom tooltip yang elegan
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

// Wrapper card untuk setiap grafik
function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
      <h3 className="mb-4 text-sm font-semibold text-gray-300">{title}</h3>
      {children}
    </div>
  );
}

export default function RealtimeCharts({ readings, t }: Props) {
  // Siapkan data untuk grafik (format X axis ke string waktu)
  const chartData = readings.map((r) => ({
    time: formatTime(r.created_at),
    ch4: parseFloat(r.ch4_ppm?.toFixed(2) ?? "0"),
    h2s: parseFloat(r.h2s_ppm?.toFixed(3) ?? "0"),
    temperature: parseFloat(r.temperature?.toFixed(1) ?? "0"),
    humidity: parseFloat(r.humidity?.toFixed(1) ?? "0"),
  }));

  const noData = readings.length === 0;

  const axisStyle = { fill: "#9ca3af", fontSize: 11 };
  const gridProps = { stroke: "#ffffff10", strokeDasharray: "4 4" };

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-white">{t.realtimeCharts.title}</h2>
        <p className="text-sm text-gray-500">{t.realtimeCharts.subtitle}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-1 xl:grid-cols-1">
        {/* ── Grafik CH4 ──────────────────────────────── */}
        <ChartCard title={t.realtimeCharts.ch4Title}>
          {noData ? (
            <div className="flex h-48 items-center justify-center text-sm text-gray-500">
              {t.realtimeCharts.noData}
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradCH4" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="time" tick={axisStyle} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis tick={axisStyle} tickLine={false} axisLine={false} unit=" ppm" width={65} />
                <Tooltip content={<CustomTooltip unit="ppm" />} />
                {/* Garis ambang batas */}
                <ReferenceLine
                  y={THRESHOLD_CH4}
                  stroke="#ef4444"
                  strokeDasharray="6 3"
                  label={{ value: `Batas ${THRESHOLD_CH4}`, fill: "#ef4444", fontSize: 10, position: "insideTopRight" }}
                />
                <Area
                  type="monotone"
                  dataKey="ch4"
                  name="CH₄"
                  stroke="#f97316"
                  strokeWidth={2}
                  fill="url(#gradCH4)"
                  dot={false}
                  activeDot={{ r: 4, fill: "#f97316" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        {/* ── Grafik H2S ──────────────────────────────── */}
        <ChartCard title={t.realtimeCharts.h2sTitle}>
          {noData ? (
            <div className="flex h-48 items-center justify-center text-sm text-gray-500">
              {t.realtimeCharts.noData}
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradH2S" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#eab308" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey="h2s"
                  name="H₂S"
                  stroke="#eab308"
                  strokeWidth={2}
                  fill="url(#gradH2S)"
                  dot={false}
                  activeDot={{ r: 4, fill: "#eab308" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        {/* ── Grafik Suhu & Kelembapan ─────────────────── */}
        <ChartCard title={t.realtimeCharts.tempHumTitle}>
          {noData ? (
            <div className="flex h-48 items-center justify-center text-sm text-gray-500">
              {t.realtimeCharts.noData}
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradHum" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="time" tick={axisStyle} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis tick={axisStyle} tickLine={false} axisLine={false} width={45} />
                <Tooltip content={<CustomTooltip unit="" />} />
                <Legend
                  wrapperStyle={{ fontSize: "11px", color: "#9ca3af", paddingTop: "8px" }}
                />
                <Area
                  type="monotone"
                  dataKey="temperature"
                  name={t.realtimeCharts.temperature}
                  stroke="#ef4444"
                  strokeWidth={2}
                  fill="url(#gradTemp)"
                  dot={false}
                  activeDot={{ r: 4 }}
                />
                <Area
                  type="monotone"
                  dataKey="humidity"
                  name={t.realtimeCharts.humidity}
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#gradHum)"
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </ChartCard>
      </div>
    </section>
  );
}
