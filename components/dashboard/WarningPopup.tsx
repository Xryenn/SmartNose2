/**
 * WarningPopup.tsx
 * ─────────────────────────────────────────────────────────────
 * Modal pop-up peringatan yang muncul otomatis ketika:
 *   - CH₄ > 1000 ppm (alert_ch4 === true)
 *   - H₂S > 10 ppm  (alert_h2s === true)
 *
 * Fitur:
 * - Auto-close setelah 10 detik dengan countdown
 * - Progress bar visual countdown
 * - Warna berbeda untuk WARNING vs CRITICAL
 * - Dapat ditutup manual
 */

"use client";

import { useEffect, useState, useCallback } from "react";
import { type SensorReading } from "@/lib/supabaseClient";
import { type Translations } from "@/i18n/id";
import { getStatusColor, THRESHOLD_CH4, THRESHOLD_H2S } from "@/lib/scoring";
import { format } from "date-fns";

const AUTO_CLOSE_SECONDS = 10;

type Props = {
  reading: SensorReading | null;
  onDismiss: () => void;
  t: Translations;
};

export default function WarningPopup({ reading, onDismiss, t }: Props) {
  const [countdown, setCountdown] = useState(AUTO_CLOSE_SECONDS);
  const [isVisible, setIsVisible] = useState(false);

  const handleDismiss = useCallback(() => {
    setIsVisible(false);
    setTimeout(onDismiss, 300); // Tunggu animasi fade-out selesai
  }, [onDismiss]);

  // Reset countdown & tampilkan saat reading baru masuk
  useEffect(() => {
    if (!reading) return;
    setCountdown(AUTO_CLOSE_SECONDS);
    setIsVisible(true);
  }, [reading?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Countdown timer
  useEffect(() => {
    if (!isVisible) return;
    if (countdown <= 0) {
      handleDismiss();
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, isVisible, handleDismiss]);

  if (!reading) return null;

  const isCritical = reading.status === "CRITICAL";
  const colors = getStatusColor(reading.status);

  // Tentukan pesan alert
  let alertMessage = "";
  if (reading.alert_ch4 && reading.alert_h2s) {
    alertMessage = t.popup.bothAlert;
  } else if (reading.alert_ch4) {
    alertMessage = t.popup.ch4Alert;
  } else {
    alertMessage = t.popup.h2sAlert;
  }

  const progressPercent = (countdown / AUTO_CLOSE_SECONDS) * 100;
  const detectedAt = format(new Date(reading.created_at), "HH:mm:ss, dd/MM/yyyy");

  return (
    <>
      {/* Backdrop dengan blur */}
      <div
        className={`fixed inset-0 z-50 flex items-start justify-center px-4 pt-4 sm:pt-8 transition-all duration-300 ${
          isVisible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={handleDismiss}
      >
        {/* Backdrop overlay */}
        <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm ${isCritical ? "bg-red-950/30" : "bg-orange-950/20"}`} />

        {/* Modal card */}
        <div
          className={`relative z-10 w-full max-w-lg transform overflow-hidden rounded-2xl border shadow-2xl transition-all duration-300 ${
            isVisible ? "translate-y-0 scale-100" : "-translate-y-4 scale-95"
          } ${isCritical ? "border-red-500/50 bg-gray-950" : "border-orange-500/50 bg-gray-950"}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Progress bar countdown */}
          <div className="h-1 w-full bg-white/10">
            <div
              className={`h-full transition-all duration-1000 ease-linear ${
                isCritical ? "bg-red-500" : "bg-orange-500"
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Header */}
          <div className={`flex items-center gap-3 px-5 pt-5 pb-4 ${isCritical ? "text-red-400" : "text-orange-400"}`}>
            {/* Ikon berkedip */}
            <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${isCritical ? "bg-red-500/20 animate-pulse" : "bg-orange-500/20"}`}>
              {isCritical ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-3.75a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </div>
            <div>
              <h3 className="font-bold text-base leading-tight">
                {isCritical ? t.popup.titleCritical : t.popup.titleWarning}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">{alertMessage}</p>
            </div>
          </div>

          {/* Data Gas */}
          <div className="mx-5 mb-4 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
            {/* CH4 */}
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${reading.alert_ch4 ? "bg-orange-400" : "bg-gray-600"}`} />
                <span className="text-xs text-gray-400">{t.popup.ch4Value}</span>
              </div>
              <p className={`text-xl font-bold tabular-nums ${reading.alert_ch4 ? "text-orange-400" : "text-gray-300"}`}>
                {reading.ch4_ppm.toFixed(1)}
                <span className="text-sm font-normal text-gray-500"> ppm</span>
              </p>
              <p className="text-xs text-gray-600">
                {t.popup.threshold}: {THRESHOLD_CH4} ppm
              </p>
            </div>

            {/* H2S */}
            <div className="space-y-1 border-l border-white/10 pl-3">
              <div className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${reading.alert_h2s ? "bg-yellow-400" : "bg-gray-600"}`} />
                <span className="text-xs text-gray-400">{t.popup.h2sValue}</span>
              </div>
              <p className={`text-xl font-bold tabular-nums ${reading.alert_h2s ? "text-yellow-400" : "text-gray-300"}`}>
                {reading.h2s_ppm.toFixed(2)}
                <span className="text-sm font-normal text-gray-500"> ppm</span>
              </p>
              <p className="text-xs text-gray-600">
                {t.popup.threshold}: {THRESHOLD_H2S} ppm
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-white/10 px-5 py-3">
            <p className="text-xs text-gray-500">
              {t.popup.detectedAt}: {detectedAt}
            </p>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500">
                {t.popup.autoClose} {countdown}s
              </span>
              <button
                onClick={handleDismiss}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  isCritical
                    ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                    : "bg-orange-500/20 text-orange-400 hover:bg-orange-500/30"
                }`}
              >
                {t.popup.dismiss}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
