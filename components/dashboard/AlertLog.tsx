/**
 * AlertLog.tsx
 * ─────────────────────────────────────────────────────────────
 * Tabel log pelanggaran ambang batas dari tabel `alerts_log`.
 * Data diambil realtime menggunakan Supabase channel.
 *
 * Kolom:
 * - Waktu Kejadian (formatted)
 * - Jenis Gas (CH4 / H2S)
 * - Tingkat Bahaya (WARNING / CRITICAL)
 * - Nilai PPM
 * - Status (Aktif / Teratasi)
 */

"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase, type AlertLog as AlertLogType } from "@/lib/supabaseClient";
import { type Translations } from "@/i18n/id";
import { getStatusColor } from "@/lib/scoring";
import { format } from "date-fns";
import { id as idLocale, enUS } from "date-fns/locale";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

type Props = {
  t: Translations;
  lang: "id" | "en";
};

const DEVICE_ID = "TPA_01";
const PAGE_SIZE = 20;

export default function AlertLog({ t, lang }: Props) {
  const [logs, setLogs] = useState<AlertLogType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const locale = lang === "id" ? idLocale : enUS;

  const fetchLogs = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error: fetchError } = await supabase
        .from("alerts_log")
        .select("*")
        .eq("device_id", DEVICE_ID)
        .order("created_at", { ascending: false })
        .limit(PAGE_SIZE);

      if (fetchError) throw fetchError;
      setLogs((data ?? []) as AlertLogType[]);
    } catch (err) {
      console.error("[AlertLog] Fetch error:", err);
      setError("Gagal memuat log alert");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial fetch + realtime subscription untuk log baru
  useEffect(() => {
    fetchLogs();

    const channel = supabase
      .channel("alert-log-realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "alerts_log",
          filter: `device_id=eq.${DEVICE_ID}`,
        },
        (payload) => {
          const newAlert = payload.new as AlertLogType;
          setLogs((prev) => [newAlert, ...prev].slice(0, PAGE_SIZE));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchLogs]);

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">{t.alertLog.title}</h2>
          <p className="text-sm text-gray-500">{t.alertLog.subtitle}</p>
        </div>
        <button
          onClick={fetchLogs}
          className="flex items-center gap-1.5 self-start rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-400 transition-all hover:border-white/30 hover:text-gray-300 sm:self-auto"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
          </svg>
          {t.alertLog.refresh}
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
        {isLoading ? (
          <div className="p-8">
            <LoadingSpinner />
            <p className="text-center text-sm text-gray-500">{t.alertLog.loading}</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center text-sm text-red-400">{error}</div>
        ) : logs.length === 0 ? (
          <div className="flex flex-col items-center gap-3 p-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-sm text-gray-400">{t.alertLog.noAlerts}</p>
          </div>
        ) : (
          /* Tabel dengan scroll horizontal untuk mobile */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t.alertLog.colTimestamp}
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t.alertLog.colType}
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t.alertLog.colSeverity}
                  </th>
                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t.alertLog.colPpm}
                  </th>
                  <th className="px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t.alertLog.colStatus}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {logs.map((log) => {
                  const colors = getStatusColor(log.severity);
                  const isResolved = log.is_resolved === true;
                  return (
                    <tr
                      key={log.id}
                      className="transition-colors hover:bg-white/5"
                    >
                      {/* Timestamp */}
                      <td className="px-5 py-3.5 text-xs text-gray-400 tabular-nums">
                        {log.created_at
                          ? format(new Date(log.created_at), "dd MMM yyyy, HH:mm:ss", { locale })
                          : "—"}
                      </td>

                      {/* Jenis Gas */}
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ${
                          log.alert_type === "CH4"
                            ? "bg-orange-500/10 text-orange-400"
                            : "bg-yellow-500/10 text-yellow-400"
                        }`}>
                          {log.alert_type === "CH4" ? "⚗ CH₄" : "🧪 H₂S"}
                        </span>
                      </td>

                      {/* Severity */}
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${colors.bg} ${colors.text}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${colors.badge}`} />
                          {log.severity}
                        </span>
                      </td>

                      {/* PPM Value */}
                      <td className="px-5 py-3.5 text-right font-mono text-sm font-semibold text-white tabular-nums">
                        {log.ppm_value?.toFixed(2)}
                        <span className="ml-1 text-xs font-normal text-gray-500">ppm</span>
                      </td>

                      {/* Status Resolved */}
                      <td className="px-5 py-3.5 text-center">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                          isResolved
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-red-500/10 text-red-400"
                        }`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${isResolved ? "bg-emerald-400" : "animate-pulse bg-red-400"}`} />
                          {isResolved ? t.alertLog.resolved : t.alertLog.unresolved}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
