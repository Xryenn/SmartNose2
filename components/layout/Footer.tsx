/**
 * Footer.tsx
 * Footer minimal dengan copyright dan info teknologi.
 */

import { type Translations } from "@/i18n/id";

export default function Footer({ t }: { t: Translations }) {
  return (
    <footer className="mt-16 border-t border-white/10 bg-gray-950/50 py-8">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <p className="text-xs text-gray-600">{t.footer.poweredBy}</p>
        </div>
      </div>
    </footer>
  );
}
