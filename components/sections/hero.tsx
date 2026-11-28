"use client";

import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import MediaFrame from "@/components/ui/media-frame";
import { profileData } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

export default function Hero() {
  const t = useTranslations("Home");
  const locale = useLocale() as Locale;

  const stats = [
    { value: t("stat1Value"), label: t("stat1Label") },
    { value: t("stat2Value"), label: t("stat2Label") },
    { value: t("stat3Value"), label: t("stat3Label") },
    { value: t("stat4Value"), label: t("stat4Label") },
  ];

  const hasGithub = Boolean(profileData.contact.githubUrl.trim());
  const hasLinkedin = Boolean(profileData.contact.linkedinUrl.trim());

  return (
    <section
      id="home"
      className="border-b border-border pt-14 pb-16 md:pt-24 md:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
        >
          {t("badge")}
        </motion.p>

        {/* Main Split Grid */}
        <div className="mt-8 grid items-start gap-12 lg:grid-cols-12">
          {/* Left Identity & Preview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <h1 className="text-4xl font-bold tracking-tight leading-[1.06] text-foreground sm:text-6xl lg:text-7xl">
              {t("greeting")}{" "}
              <span className="block font-serif font-normal italic">
                {profileData.name}.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-xl leading-snug text-foreground sm:text-2xl">
              {t("rolePrefix")}{" "}
              <span className="font-semibold underline decoration-border-strong underline-offset-4">
                {t("role")}
              </span>{" "}
              <span className="text-muted-foreground">{t("roleSuffix")}</span>
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {t("summary")}
            </p>

            {/* Primary & Social Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#about"
                className="inline-flex items-center gap-2 bg-invert-bg px-6 py-3 text-sm font-medium text-invert-fg transition-opacity hover:opacity-85"
              >
                {t("ctaAbout")}
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted"
              >
                {t("ctaProjects")}
              </a>

              {hasGithub ? (
                <a
                  href={profileData.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-border px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  {t("ctaGithub")}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}

              {hasLinkedin ? (
                <a
                  href={profileData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-border px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  {t("ctaLinkedin")}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </motion.div>

          {/* Right Portrait Slot */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="lg:col-span-4"
          >
            <div className="group border border-border bg-surface p-3">
              <MediaFrame
                src={profileData.avatarImage}
                alt={profileData.name}
                aspectClassName="aspect-[4/5]"
                placeholderLabel={t("photoSlotLabel")}
                placeholderHint={t("photoSlotHint")}
              />
              <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <span>{profileData.education.institution}</span>
                <span>{profileData.location[locale]}</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
