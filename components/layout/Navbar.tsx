/**
 * Navbar.tsx
 * ─────────────────────────────────────────────────────────────
 * Navigation bar dengan:
 * - Logo + judul sistem
 * - Indikator status koneksi realtime
 * - Toggle bahasa ID/EN
 */

"use client";

import { type Translations } from "@/i18n/id";

type NavbarProps = {
  t: Translations;
  lang: "id" | "en";
  onLangToggle: () => void;
  isConnected: boolean;
};

export default function Navbar({ t, lang, onLangToggle, isConnected }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/50 backdrop-blur-xl">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* ── Logo & Judul ────────────────────────────── */}
          <div className="flex items-center gap-3">
            {/* Ikon SmartNose */}
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/25">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 text-white"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15m-4.05-11.896c.251.023.501.05.75.082M19.8 15l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.607L5 14.5m14.8.5l-1.8 9"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white sm:text-base">
                {t.nav.title}
              </h1>
              <p className="hidden text-xs text-gray-400 sm:block">
                {t.nav.subtitle}
              </p>
            </div>
          </div>

          {/* ── Kanan: Status Koneksi + Toggle Bahasa ─── */}
          <div className="flex items-center gap-3">
            {/* Indikator Realtime */}
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  isConnected
                    ? "animate-pulse bg-emerald-400"
                    : "bg-red-400"
                }`}
              />
              <span className="hidden text-xs font-medium text-gray-300 sm:block">
                {isConnected ? "Realtime" : "Disconnected"}
              </span>
            </div>

            {/* Toggle Bahasa */}
            <button
              onClick={onLangToggle}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-300 transition-all hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-400"
              title={lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
            >
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M7 2a1 1 0 011 1v1h3a1 1 0 110 2H9.578a18.87 18.87 0 01-1.724 4.78c.29.354.596.696.914 1.026a1 1 0 11-1.44 1.389 21.034 21.034 0 01-.554-.6 19.098 19.098 0 01-3.107 3.567 1 1 0 01-1.334-1.49 17.087 17.087 0 003.13-3.733 18.992 18.992 0 01-1.487-2.494 1 1 0 111.79-.89c.234.47.489.928.764 1.372.417-.934.752-1.913.997-2.927H3a1 1 0 110-2h3V3a1 1 0 011-1zm6 6a1 1 0 01.894.553l2.991 5.982a.869.869 0 01.02.037l.99 1.98a1 1 0 11-1.79.895L15.383 16h-4.764l-.724 1.447a1 1 0 11-1.788-.894l.99-1.98.019-.038 2.99-5.982A1 1 0 0113 8zm-1.382 6h2.764L13 11.236 11.618 14z"
                  clipRule="evenodd"
                />
              </svg>
              {t.nav.langButton}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
