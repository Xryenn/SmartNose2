/**
 * id.ts — Teks Bahasa Indonesia
 * ─────────────────────────────────────────────────────────────
 * Semua string yang tampil di UI dalam Bahasa Indonesia.
 */

const id = {
  // ── Navbar ──────────────────────────────────────────────────
  nav: {
    title: "SmartNose V2",
    subtitle: "Sistem Monitoring Gas TPA",
    dashboard: "Dashboard",
    langButton: "EN",
  },

  // ── Status Sensor ────────────────────────────────────────────
  sensor: {
    online: "Online",
    offline: "Offline",
    lastUpdate: "Update Terakhir",
    deviceId: "ID Perangkat",
    location: "Lokasi",
    noData: "Belum ada data",
  },

  // ── Kartu Statistik ──────────────────────────────────────────
  stats: {
    title: "Statistik Rata-rata (24 Jam Terakhir)",
    avgCH4: "Rata-rata CH₄",
    avgH2S: "Rata-rata H₂S",
    avgTemp: "Rata-rata Suhu",
    avgHumidity: "Rata-rata Kelembapan",
    loading: "Memuat...",
    dataPoints: "titik data",
  },

  // ── Status Score ─────────────────────────────────────────────
  score: {
    title: "Status Kualitas Udara",
    current: "Status Saat Ini",
    score: "Skor",
    SAFE: "AMAN",
    REEK: "BERBAU",
    WARNING: "PERINGATAN",
    CRITICAL: "KRITIS",
  },

  // ── Grafik Realtime ──────────────────────────────────────────
  realtimeCharts: {
    title: "Grafik Realtime",
    subtitle: "Menampilkan 20 data terakhir secara live",
    ch4Title: "Metana (CH₄) Real-time",
    h2sTitle: "Hidrogen Sulfida (H₂S) Real-time",
    tempHumTitle: "Suhu & Kelembapan Real-time",
    temperature: "Suhu (°C)",
    humidity: "Kelembapan (%)",
    ppm: "ppm",
    celsius: "°C",
    percent: "%",
    noData: "Menunggu data dari sensor...",
    time: "Waktu",
  },

  // ── Grafik Historis ──────────────────────────────────────────
  historyCharts: {
    title: "Grafik Riwayat",
    subtitle: "Data agregat historis dari database",
    filter1h: "1 Jam",
    filter24h: "24 Jam",
    filter7d: "7 Hari",
    ch4Title: "Riwayat CH₄",
    h2sTitle: "Riwayat H₂S",
    tempHumTitle: "Riwayat Suhu & Kelembapan",
    loading: "Memuat data historis...",
    noData: "Tidak ada data historis",
    threshold: "Ambang Batas",
  },

  // ── Alert Log ────────────────────────────────────────────────
  alertLog: {
    title: "Log Pelanggaran Ambang Batas",
    subtitle: "Riwayat kejadian gas melebihi batas aman",
    colTimestamp: "Waktu Kejadian",
    colType: "Jenis Gas",
    colSeverity: "Tingkat Bahaya",
    colPpm: "Nilai (ppm)",
    colStatus: "Status",
    resolved: "Teratasi",
    unresolved: "Aktif",
    noAlerts: "Tidak ada log peringatan",
    loading: "Memuat log...",
    refresh: "Refresh",
  },

  // ── Pop-up Warning ───────────────────────────────────────────
  popup: {
    titleWarning: "⚠ PERINGATAN GAS BERBAHAYA",
    titleCritical: "🚨 BAHAYA KRITIS — EVAKUASI!",
    ch4Alert: "Konsentrasi Metana (CH₄) melebihi ambang batas!",
    h2sAlert: "Konsentrasi Hidrogen Sulfida (H₂S) melebihi ambang batas!",
    bothAlert: "CH₄ dan H₂S melebihi ambang batas!",
    ch4Value: "CH₄",
    h2sValue: "H₂S",
    threshold: "Batas Aman",
    dismiss: "Tutup",
    autoClose: "Menutup otomatis dalam",
    seconds: "detik",
    detectedAt: "Terdeteksi pada",
  },

  // ── Footer ───────────────────────────────────────────────────
  footer: {
    copyright: "SmartNose V2 — Sistem Monitoring Gas TPA",
    poweredBy: "Didukung oleh Supabase Realtime & Next.js",
  },

  // ── Peta Lokasi ──────────────────────────────────────────────
  map: {
    title: "Lokasi Sensor (GPS)",
    subtitle: "Titik koordinat terkini perangkat secara real-time",
    searching: "Sedang mencari sinyal GPS...",
    noData: "Data lokasi belum tersedia",
    latitude: "Lintang",
    longitude: "Bujur",
    viewOnMaps: "Buka di Google Maps",
  },
};

export default id;
export type Translations = typeof id;
