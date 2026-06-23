/**
 * useHistoricalData.ts
 * ─────────────────────────────────────────────────────────────
 * Custom Hook untuk mengambil data historis/agregat dari Supabase.
 *
 * Menyediakan:
 * - Array data sensor untuk periode waktu tertentu (1h, 24h, 7d)
 * - Rata-rata CH₄, H₂S, Suhu, dan Kelembapan
 * - Jumlah total data point dalam periode tersebut
 */

"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase, type SensorReading } from "@/lib/supabaseClient";

const DEVICE_ID = "TPA_01";

export type TimeFilter = "1h" | "24h" | "7d";

export type Averages = {
  ch4: number;
  h2s: number;
  temperature: number;
  humidity: number;
  count: number;
};

export type HistoricalState = {
  data: SensorReading[];
  averages: Averages;
  isLoading: boolean;
  error: string | null;
  filter: TimeFilter;
  setFilter: (filter: TimeFilter) => void;
  refetch: () => void;
};

/**
 * Menghitung timestamp awal berdasarkan filter yang dipilih
 */
function getStartTime(filter: TimeFilter): string {
  const now = new Date();
  switch (filter) {
    case "1h":
      now.setHours(now.getHours() - 1);
      break;
    case "7d":
      now.setDate(now.getDate() - 7);
      break;
    default: // "24h"
      now.setHours(now.getHours() - 24);
  }
  return now.toISOString();
}

/**
 * Hitung rata-rata dari array SensorReading
 */
function computeAverages(data: SensorReading[]): Averages {
  if (data.length === 0) {
    return { ch4: 0, h2s: 0, temperature: 0, humidity: 0, count: 0 };
  }

  const sum = data.reduce(
    (acc, reading) => ({
      ch4: acc.ch4 + (reading.ch4_ppm ?? 0),
      h2s: acc.h2s + (reading.h2s_ppm ?? 0),
      temperature: acc.temperature + (reading.temperature ?? 0),
      humidity: acc.humidity + (reading.humidity ?? 0),
    }),
    { ch4: 0, h2s: 0, temperature: 0, humidity: 0 }
  );

  const count = data.length;
  return {
    ch4: parseFloat((sum.ch4 / count).toFixed(2)),
    h2s: parseFloat((sum.h2s / count).toFixed(2)),
    temperature: parseFloat((sum.temperature / count).toFixed(2)),
    humidity: parseFloat((sum.humidity / count).toFixed(2)),
    count,
  };
}

export function useHistoricalData(): HistoricalState {
  const [data, setData] = useState<SensorReading[]>([]);
  const [averages, setAverages] = useState<Averages>({
    ch4: 0,
    h2s: 0,
    temperature: 0,
    humidity: 0,
    count: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<TimeFilter>("24h");

  const fetchHistoricalData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const startTime = getStartTime(filter);

      // Limit data points untuk grafik yang responsif
      // 7d → max 336 poin (1/30 mnt), 24h → max 288, 1h → max 120
      const limitMap: Record<TimeFilter, number> = {
        "1h": 120,
        "24h": 288,
        "7d": 500,
      };

      const { data: fetchedData, error: fetchError } = await supabase
        .from("sensor_readings")
        .select("*")
        .eq("device_id", DEVICE_ID)
        .gte("created_at", startTime)
        .order("created_at", { ascending: true })
        .limit(limitMap[filter]);

      if (fetchError) throw fetchError;

      const readings = (fetchedData ?? []) as SensorReading[];
      setData(readings);
      setAverages(computeAverages(readings));
    } catch (err) {
      console.error("[useHistoricalData] Error:", err);
      setError("Gagal mengambil data historis");
    } finally {
      setIsLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchHistoricalData();
  }, [fetchHistoricalData]);

  return {
    data,
    averages,
    isLoading,
    error,
    filter,
    setFilter,
    refetch: fetchHistoricalData,
  };
}
