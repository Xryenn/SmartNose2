/**
 * useRealtimeData.ts
 * ─────────────────────────────────────────────────────────────
 * Custom Hook untuk berlangganan data realtime dari Supabase.
 *
 * Cara Kerja:
 * 1. Subscribe ke tabel `sensor_readings` via supabase.channel()
 * 2. Setiap INSERT baru akan ditangkap dan ditambahkan ke state
 * 3. Hanya menyimpan MAX_POINTS data terbaru (untuk grafik rolling)
 * 4. Mengekspos data terbaru (latest) untuk kartu statistik & alert trigger
 *
 * Cleanup otomatis saat komponen unmount (unsubscribe channel).
 */

"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase, type SensorReading } from "@/lib/supabaseClient";

const MAX_POINTS = 20;     // Jumlah data point maksimum di grafik realtime
const DEVICE_ID = "TPA_01"; // ID device yang dimonitor

export type RealtimeState = {
  /** Array data terbaru (rolling window, max MAX_POINTS item) */
  readings: SensorReading[];
  /** Data paling baru saja, untuk status card & popup trigger */
  latest: SensorReading | null;
  /** Status koneksi channel Supabase */
  isConnected: boolean;
  /** Error jika terjadi masalah koneksi */
  error: string | null;
};

export function useRealtimeData(): RealtimeState {
  const [readings, setReadings] = useState<SensorReading[]>([]);
  const [latest, setLatest] = useState<SensorReading | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ── Fetch data awal (seed grafik saat pertama mount) ─────────
  const fetchInitialData = useCallback(async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from("sensor_readings")
        .select("*")
        .eq("device_id", DEVICE_ID)
        .order("created_at", { ascending: false })
        .limit(MAX_POINTS);

      if (fetchError) throw fetchError;

      if (data && data.length > 0) {
        // Balik urutan agar grafik dari kiri ke kanan (lama → baru)
        const sorted = [...data].reverse() as SensorReading[];
        setReadings(sorted);
        setLatest(sorted[sorted.length - 1]);
      }
    } catch (err) {
      console.error("[useRealtimeData] Error fetching initial data:", err);
      setError("Gagal mengambil data awal dari Supabase");
    }
  }, []);

  // ── Setup Realtime Subscription ──────────────────────────────
  useEffect(() => {
    fetchInitialData();

    const channel = supabase
      .channel("smartnose-realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",         // Hanya tangkap data baru
          schema: "public",
          table: "sensor_readings",
          filter: `device_id=eq.${DEVICE_ID}`,
        },
        (payload) => {
          const newReading = payload.new as SensorReading;
          console.log("[Realtime] Data baru diterima:", newReading);

          setReadings((prev) => {
            // Tambah data baru, potong dari depan jika melebihi MAX_POINTS
            const updated = [...prev, newReading];
            return updated.slice(-MAX_POINTS);
          });
          setLatest(newReading);
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          console.log("[Realtime] Channel berhasil terhubung ✓");
          setIsConnected(true);
          setError(null);
        } else if (status === "CHANNEL_ERROR") {
          console.error("[Realtime] Channel error!");
          setIsConnected(false);
          setError("Koneksi realtime terputus. Memeriksa ulang...");
        } else if (status === "CLOSED") {
          setIsConnected(false);
        }
      });

    // ── Cleanup saat komponen unmount ────────────────────────
    return () => {
      console.log("[Realtime] Unsubscribing channel...");
      supabase.removeChannel(channel);
    };
  }, [fetchInitialData]);

  return { readings, latest, isConnected, error };
}
