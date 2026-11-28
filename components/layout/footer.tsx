"use client";

import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { profileData } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

export default function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const locale = useLocale() as Locale;

  const socials = [
    { label: "GitHub", href: profileData.contact.githubUrl },
    { label: "LinkedIn", href: profileData.contact.linkedinUrl },
    {
      label: "Email",
      href: profileData.contact.email
        ? `mailto:${profileData.contact.email}`
        : "",
    },
    { label: "WhatsApp", href: profileData.contact.whatsappUrl },
  ].filter((item) => item.href.trim().length > 0);

  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="text-sm font-bold tracking-[0.2em]">
              {profileData.brandWordmark}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("bio")}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {t("navigationTitle")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  className="text-foreground/80 transition-colors hover:text-foreground"
                >
                  {tNav("home")}
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-foreground/80 transition-colors hover:text-foreground"
                >
                  {tNav("about")}
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-foreground/80 transition-colors hover:text-foreground"
                >
                  {tNav("projects")}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-foreground/80 transition-colors hover:text-foreground"
                >
                  {tNav("contact")}
                </a>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {t("connectTitle")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {socials.length > 0 ? (
                socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={
                        item.href.startsWith("mailto:") ? undefined : "_blank"
                      }
                      rel={
                        item.href.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="inline-flex items-center gap-1 text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))
              ) : (
                <li>
                  <a
                    href="#contact"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {tNav("contact")}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Location & Status */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {t("detailsTitle")}
            </h3>
            <p className="mt-4 text-sm text-foreground">
              {profileData.location[locale]}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {t("availability")}
            </p>
          </div>
        </div>

        {/* Bottom Legal Row */}
      </div>
    </footer>
  );
}
