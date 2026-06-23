/**
 * supabaseClient.ts
 * ─────────────────────────────────────────────────────────────
 * Instansiasi tunggal Supabase client (Singleton Pattern).
 * Import file ini di mana saja yang membutuhkan koneksi Supabase.
 *
 * Menggunakan NEXT_PUBLIC_ prefix agar bisa diakses di sisi client
 * (browser) maupun server (Next.js App Router).
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Supabase URL atau Anon Key tidak ditemukan. " +
      "Pastikan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY " +
      "sudah diset di file .env.local"
  );
}

// Ekspor client Supabase yang siap digunakan
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10, // Batasi event untuk performa optimal
    },
  },
});

// Tipe TypeScript untuk tabel-tabel Supabase
export type SensorReading = {
  id: number;
  device_id: string;
  ch4_ppm: number;
  h2s_ppm: number;
  temperature: number;
  humidity: number;
  alert_ch4: boolean;
  alert_h2s: boolean;
  latitude: number | null;
  longitude: number | null;
  gps_valid: boolean | null;
  uptime_ms: number | null;
  score: number;
  status: string;
  created_at: string;
};

export type AlertLog = {
  id: number;
  device_id: string;
  alert_type: string; // "CH4" | "H2S"
  severity: string;   // "WARNING" | "CRITICAL"
  ppm_value: number;
  latitude: number | null;
  longitude: number | null;
  is_resolved: boolean | null;
  resolved_at: string | null;
  created_at: string;
};

export type Device = {
  device_id: string;
  device_name: string;
  location: string | null;
  latitude: number | null;
  longitude: number | null;
  threshold_ch4: number | null;
  threshold_h2s: number | null;
  r0_mq4: number | null;
  r0_mq136: number | null;
  is_active: boolean | null;
  last_seen: string | null;
  created_at: string | null;
  updated_at: string | null;
};
