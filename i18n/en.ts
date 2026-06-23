/**
 * en.ts — English Language Translations
 * ─────────────────────────────────────────────────────────────
 * All UI strings in English.
 */

import type { Translations } from "./id";

const en: Translations = {
  // ── Navbar ──────────────────────────────────────────────────
  nav: {
    title: "SmartNose V2",
    subtitle: "Landfill Gas Monitoring System",
    dashboard: "Dashboard",
    langButton: "ID",
  },

  // ── Status Sensor ────────────────────────────────────────────
  sensor: {
    online: "Online",
    offline: "Offline",
    lastUpdate: "Last Update",
    deviceId: "Device ID",
    location: "Location",
    noData: "No data yet",
  },

  // ── Kartu Statistik ──────────────────────────────────────────
  stats: {
    title: "Average Statistics (Last 24 Hours)",
    avgCH4: "Avg CH₄",
    avgH2S: "Avg H₂S",
    avgTemp: "Avg Temperature",
    avgHumidity: "Avg Humidity",
    loading: "Loading...",
    dataPoints: "data points",
  },

  // ── Status Score ─────────────────────────────────────────────
  score: {
    title: "Air Quality Status",
    current: "Current Status",
    score: "Score",
    SAFE: "SAFE",
    REEK: "REEK",
    WARNING: "WARNING",
    CRITICAL: "CRITICAL",
  },

  // ── Grafik Realtime ──────────────────────────────────────────
  realtimeCharts: {
    title: "Realtime Charts",
    subtitle: "Showing last 20 live data points",
    ch4Title: "Methane (CH₄) Real-time",
    h2sTitle: "Hydrogen Sulfide (H₂S) Real-time",
    tempHumTitle: "Temperature & Humidity Real-time",
    temperature: "Temperature (°C)",
    humidity: "Humidity (%)",
    ppm: "ppm",
    celsius: "°C",
    percent: "%",
    noData: "Waiting for sensor data...",
    time: "Time",
  },

  // ── Grafik Historis ──────────────────────────────────────────
  historyCharts: {
    title: "Historical Charts",
    subtitle: "Aggregated historical data from database",
    filter1h: "1 Hour",
    filter24h: "24 Hours",
    filter7d: "7 Days",
    ch4Title: "CH₄ History",
    h2sTitle: "H₂S History",
    tempHumTitle: "Temperature & Humidity History",
    loading: "Loading historical data...",
    noData: "No historical data available",
    threshold: "Threshold",
  },

  // ── Alert Log ────────────────────────────────────────────────
  alertLog: {
    title: "Threshold Violation Log",
    subtitle: "History of gas levels exceeding safe limits",
    colTimestamp: "Timestamp",
    colType: "Gas Type",
    colSeverity: "Severity",
    colPpm: "Value (ppm)",
    colStatus: "Status",
    resolved: "Resolved",
    unresolved: "Active",
    noAlerts: "No alert logs found",
    loading: "Loading logs...",
    refresh: "Refresh",
  },

  // ── Pop-up Warning ───────────────────────────────────────────
  popup: {
    titleWarning: "⚠ GAS HAZARD WARNING",
    titleCritical: "🚨 CRITICAL DANGER — EVACUATE!",
    ch4Alert: "Methane (CH₄) concentration exceeds safe threshold!",
    h2sAlert: "Hydrogen Sulfide (H₂S) concentration exceeds safe threshold!",
    bothAlert: "Both CH₄ and H₂S exceed safe thresholds!",
    ch4Value: "CH₄",
    h2sValue: "H₂S",
    threshold: "Safe Limit",
    dismiss: "Dismiss",
    autoClose: "Auto-closing in",
    seconds: "seconds",
    detectedAt: "Detected at",
  },

  // ── Footer ───────────────────────────────────────────────────
  footer: {
    copyright: "SmartNose V2 — Landfill Gas Monitoring System",
    poweredBy: "Powered by Supabase Realtime & Next.js",
  },

  // ── Peta Lokasi ──────────────────────────────────────────────
  map: {
    title: "Sensor Location (GPS)",
    subtitle: "Real-time device coordinates",
    searching: "Searching for GPS signal...",
    noData: "Location data unavailable",
    latitude: "Latitude",
    longitude: "Longitude",
    viewOnMaps: "View on Google Maps",
  },
};

export default en;
