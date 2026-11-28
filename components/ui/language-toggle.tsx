"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export default function LanguageToggle() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("Nav");

  const handleSwitch = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale, scroll: false });
  };

  return (
    <div
      role="group"
      aria-label={t("language")}
      className="inline-flex items-center border border-border bg-surface p-0.5 font-mono text-[11px] uppercase tracking-wider"
    >
      {(["en", "id"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => handleSwitch(code)}
            className={`px-2 py-1 transition-colors ${
              active
                ? "bg-invert-bg text-invert-fg font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-pressed={active}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
