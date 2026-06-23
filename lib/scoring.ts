/**
 * scoring.ts
 * ─────────────────────────────────────────────────────────────
 * Fungsi kalkulasi skor dan status kualitas udara berdasarkan
 * formula dari referensi dosen:
 *
 *  H(H₂S):  4 jika H₂S > 20
 *            3 jika 10 < H₂S ≤ 20
 *            2 jika 3  < H₂S ≤ 10
 *            1 jika H₂S ≤ 3
 *
 *  M(CH₄):  4 jika CH₄ > 3000
 *            3 jika 1000 < CH₄ ≤ 3000
 *            1 jika CH₄ ≤ 1000
 *
 *  S = max(H, M)
 *
 *  Peta Status:
 *    1 → SAFE
 *    2 → REEK
 *    3 → WARNING
 *    4 → CRITICAL
 */

// ── Ambang batas untuk pop-up alert di web (sesuai ESP32 THRESHOLD) ──
export const THRESHOLD_CH4 = 1000; // ppm
export const THRESHOLD_H2S = 10;   // ppm

/**
 * Menghitung skor H₂S (H) berdasarkan konsentrasi H₂S dalam ppm
 */
export function scoreH2S(h2s: number): number {
  if (h2s > 20) return 4;
  if (h2s > 10) return 3;
  if (h2s > 3)  return 2;
  return 1;
}

/**
 * Menghitung skor CH₄ (M) berdasarkan konsentrasi CH₄ dalam ppm
 */
export function scoreCH4(ch4: number): number {
  if (ch4 > 3000) return 4;
  if (ch4 > 1000) return 3;
  return 1;
}

/**
 * Menghitung skor akhir S = max(H, M)
 */
export function calculateFinalScore(ch4: number, h2s: number): number {
  return Math.max(scoreH2S(h2s), scoreCH4(ch4));
}

/**
 * Mengkonversi skor numerik ke label status string
 */
export function getStatusLabel(score: number): string {
  switch (score) {
    case 4:  return "CRITICAL";
    case 3:  return "WARNING";
    case 2:  return "REEK";
    default: return "SAFE";
  }
}

/**
 * Mengembalikan warna Tailwind CSS berdasarkan status
 */
export function getStatusColor(status: string): {
  bg: string;
  text: string;
  border: string;
  badge: string;
  shadow: string;
} {
  switch (status.toUpperCase()) {
    case "CRITICAL":
      return {
        bg: "bg-red-500/20",
        text: "text-red-400",
        border: "border-red-500/50",
        badge: "bg-red-500",
        shadow: "shadow-lg shadow-red-500/20",
      };
    case "WARNING":
      return {
        bg: "bg-orange-500/20",
        text: "text-orange-400",
        border: "border-orange-500/50",
        badge: "bg-orange-500",
        shadow: "shadow-lg shadow-orange-500/20",
      };
    case "REEK":
      return {
        bg: "bg-yellow-500/20",
        text: "text-yellow-400",
        border: "border-yellow-500/50",
        badge: "bg-yellow-500",
        shadow: "shadow-lg shadow-yellow-500/20",
      };
    default: // SAFE
      return {
        bg: "bg-emerald-500/20",
        text: "text-emerald-400",
        border: "border-emerald-500/50",
        badge: "bg-emerald-500",
        shadow: "shadow-lg shadow-emerald-500/20",
      };
  }
}

/**
 * Cek apakah sensor dianggap online berdasarkan timestamp terakhir
 * Offline jika > 90 detik tidak ada data (30s interval + 1 menit toleransi)
 */
export function isSensorOnline(lastTimestamp: string | null): boolean {
  if (!lastTimestamp) return false;
  const lastTime = new Date(lastTimestamp).getTime();
  const now = Date.now();
  return now - lastTime < 90_000; // 90 detik
}
