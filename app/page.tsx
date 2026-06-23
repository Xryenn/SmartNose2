/**
 * page.tsx — Dashboard Utama
 * ─────────────────────────────────────────────────────────────
 * Halaman dashboard yang mengintegrasikan semua komponen:
 * - Realtime subscription Supabase
 * - Kartu statistik rata-rata
 * - Grafik realtime & historis
 * - Pop-up warning otomatis
 * - Tabel alert log
 * - Toggle bahasa ID/EN
 *
 * Ini adalah 'use client' karena membutuhkan state, hooks,
 * dan Supabase realtime di sisi browser.
 */

"use client";

import { useState, useEffect, useCallback, useRef } from "react";

// Komponen UI
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StatusCard from "@/components/dashboard/StatusCard";
import SensorStatusBadge from "@/components/dashboard/SensorStatusBadge";
import RealtimeCharts from "@/components/dashboard/RealtimeCharts";
import HistoryCharts from "@/components/dashboard/HistoryCharts";
import AlertLog from "@/components/dashboard/AlertLog";
import WarningPopup from "@/components/dashboard/WarningPopup";

// Hooks
import { useRealtimeData } from "@/hooks/useRealtimeData";
import { useHistoricalData } from "@/hooks/useHistoricalData";

// i18n
import idTranslations from "@/i18n/id";
import enTranslations from "@/i18n/en";

import dynamic from "next/dynamic";

// Komponen Map diimport secara dinamis (tanpa SSR) agar Leaflet bisa mengakses objek window
const DeviceMap = dynamic(() => import("@/components/dashboard/DeviceMap"), { ssr: false });

// Types
import { type SensorReading } from "@/lib/supabaseClient";

export default function DashboardPage() {
  // ── State Bahasa ──────────────────────────────────────────────
  const [lang, setLang] = useState<"id" | "en">("id");
  const t = lang === "id" ? idTranslations : enTranslations;

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "id" ? "en" : "id"));
  }, []);

  // ── Realtime Data ─────────────────────────────────────────────
  const { readings, latest, isConnected, error: realtimeError } = useRealtimeData();

  // ── Historical Data ───────────────────────────────────────────
  const historical = useHistoricalData();

  // ── Pop-up Warning State ──────────────────────────────────────
  const [alertReading, setAlertReading] = useState<SensorReading | null>(null);
  const lastAlertIdRef = useRef<number | null>(null);

  /**
   * Trigger pop-up setiap kali data baru masuk dan mengandung alert.
   * Gunakan ref untuk mencegah popup muncul berulang untuk data yang sama.
   */
  useEffect(() => {
    if (!latest) return;
    if (latest.id === lastAlertIdRef.current) return; // Sudah ditampilkan

    const hasAlert = latest.alert_ch4 === true || latest.alert_h2s === true;
    if (hasAlert) {
      lastAlertIdRef.current = latest.id;
      setAlertReading(latest);
    }
  }, [latest]);

  const handleDismissAlert = useCallback(() => {
    setAlertReading(null);
  }, []);

  // ── Pesan error realtime (non-blocking banner) ────────────────
  const [showErrorBanner, setShowErrorBanner] = useState(false);
  useEffect(() => {
    setShowErrorBanner(!!realtimeError);
  }, [realtimeError]);

  return (
    <div className="flex min-h-screen flex-col bg-transparent">
      {/* ── Navbar ──────────────────────────────────────────── */}
      <Navbar
        t={t}
        lang={lang}
        onLangToggle={toggleLang}
        isConnected={isConnected}
      />

      {/* ── Error Banner (non-blocking) ─────────────────────── */}
      {showErrorBanner && realtimeError && (
        <div className="flex items-center justify-between gap-3 bg-red-500/10 border-b border-red-500/20 px-4 py-2">
          <p className="text-xs text-red-400">⚠ {realtimeError}</p>
          <button
            onClick={() => setShowErrorBanner(false)}
            className="text-xs text-red-400/60 hover:text-red-400"
          >
            ✕
          </button>
        </div>
      )}

      {/* ── Main Content ────────────────────────────────────── */}
      <main className="mx-auto w-full max-w-screen-2xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="space-y-8">

          {/* ── Sensor Status Banner ─────────────────────── */}
          <SensorStatusBadge latest={latest} t={t} lang={lang} />

          {/* ── Kartu Statistik Rata-rata ──────────────── */}
          <StatusCard
            averages={historical.averages}
            latest={latest}
            isLoading={historical.isLoading}
            t={t}
          />

          {/* ── Divider ──────────────────────────────────── */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* ── Peta Lokasi (Device Map) ──────────────────── */}
          <DeviceMap latest={latest} t={t} />

          {/* ── Divider ──────────────────────────────────── */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* ── Grafik Realtime ───────────────────────────── */}
          <RealtimeCharts readings={readings} t={t} />

          {/* ── Divider ──────────────────────────────────── */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* ── Grafik Historis ───────────────────────────── */}
          <HistoryCharts historical={historical} t={t} />

          {/* ── Divider ──────────────────────────────────── */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* ── Alert Log Table ───────────────────────────── */}
          <AlertLog t={t} lang={lang} />

        </div>
      </main>

      {/* ── Footer ──────────────────────────────────────────── */}
      <Footer t={t} />

      {/* ── Pop-up Warning (Portal ke atas semua layer) ─────── */}
      {alertReading && (
        <WarningPopup
          reading={alertReading}
          onDismiss={handleDismissAlert}
          t={t}
        />
      )}
    </div>
  );
}
