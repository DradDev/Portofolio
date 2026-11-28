"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import MediaFrame from "@/components/ui/media-frame";
import {
  certificationsData,
  dnaPillars,
  skillGroups,
  storyMilestones,
  type CertificateItem,
} from "@/data/about";
import type { Locale } from "@/i18n/routing";

export default function About() {
  const t = useTranslations("About");
  const locale = useLocale() as Locale;

  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [activeDnaId, setActiveDnaId] = useState(dnaPillars[0].id);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const activeChapter = storyMilestones[activeChapterIdx];

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    dnaPillars.forEach((pillar) => {
      const el = document.getElementById(`dna-${pillar.id}`);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveDnaId(pillar.id);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  const scrollToDna = (id: string) => {
    setActiveDnaId(id);
    const el = document.getElementById(`dna-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section id="about" className="border-b border-border">
      {/* =================================================================== */}
      {/* PART 1: "The story so far." + 4-Column Hairline Grid + Chapter View */}
      {/* =================================================================== */}
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              {t("storyHeading")}
            </h2>
          </div>
          <div className="md:col-span-6">
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              {t("storyLead")}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {t("storyHelper")}
            </p>
          </div>
        </div>

        {/* 4-Column Hairline Grid (Cretivox Story Grid) */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-border border border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {storyMilestones.map((item, idx) => {
            const isSelected = idx === activeChapterIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveChapterIdx(idx)}
                className={`group flex flex-col justify-between p-6 text-left transition-colors ${
                  isSelected
                    ? "bg-surface-elevated"
                    : "bg-background hover:bg-surface"
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    <span>{item.phase}</span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? "bg-foreground" : "bg-border"
                      }`}
                    />
                  </div>

                  <MediaFrame
                    src={item.image}
                    alt={item.title[locale]}
                    aspectClassName="aspect-[4/3]"
                    placeholderLabel={t("photoPendingLabel")}
                    placeholderHint={t("photoPendingHint")}
                  />

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-1 font-serif text-base italic text-muted-foreground">
                    {item.year}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {item.summary[locale]}
                </p>
              </button>
            );
          })}
        </div>

        {/* Expanded Chapter Detail Panel (Adapts Cretivox Horizontal Story Panels) */}
        <div className="mt-8 border border-border bg-surface p-6 md:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span>
                {t("activeChapterLabel")} {activeChapter.phase} / 0
                {storyMilestones.length}
              </span>
              <span>·</span>
              <span className="text-foreground">
                {activeChapter.detailDate[locale]}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveChapterIdx((prev) =>
                    prev === 0 ? storyMilestones.length - 1 : prev - 1
                  )
                }
                className="inline-flex h-9 w-9 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-muted"
                aria-label="Previous chapter"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveChapterIdx((prev) =>
                    prev === storyMilestones.length - 1 ? 0 : prev + 1
                  )
                }
                className="inline-flex h-9 w-9 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-muted"
                aria-label="Next chapter"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeChapter.id}-${locale}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid items-center gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <MediaFrame
                  src={activeChapter.image}
                  alt={activeChapter.detailHeading[locale]}
                  aspectClassName="aspect-[4/3]"
                  placeholderLabel={t("photoPendingLabel")}
                  placeholderHint={t("photoPendingHint")}
                />
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-serif text-3xl leading-tight text-foreground md:text-4xl">
                  {activeChapter.detailHeading[locale]}
                </h3>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {activeChapter.detailParagraphs[locale].map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start justify-center border-t border-border pt-6 lg:col-span-3 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 lg:text-right">
                <span className="font-mono text-6xl font-bold tracking-tighter text-foreground md:text-7xl">
                  {activeChapter.highlightStat.value}
                </span>
                <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {activeChapter.highlightStat.label[locale]}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* =================================================================== */}
      {/* PART 2: Sticky Sidebar + Stacked Cards ("The DNA inside how I work")*/}
      {/* =================================================================== */}
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sticky Left Sidebar */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
              <h3 className="font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
                {t("dnaTitle")}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                {t("dnaSubtitle")}
              </p>

              <ul className="mt-10 space-y-3 border-l border-border pl-4">
                {dnaPillars.map((pillar) => {
                  const isActive = activeDnaId === pillar.id;
                  return (
                    <li key={pillar.id}>
                      <button
                        type="button"
                        onClick={() => scrollToDna(pillar.id)}
                        className={`text-left text-base transition-all ${
                          isActive
                            ? "translate-x-1 font-semibold text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {pillar.tabLabel[locale]}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Stacked Cards */}
            <div className="space-y-8 lg:col-span-7">
              {dnaPillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.id}
                  id={`dna-${pillar.id}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group border border-border bg-surface p-6 md:p-8"
                >
                  <div className="grid items-center gap-6 md:grid-cols-12">
                    <div className="md:col-span-5">
                      <MediaFrame
                        src={pillar.image}
                        alt={pillar.title[locale]}
                        aspectClassName="aspect-[4/3]"
                        placeholderLabel={t("photoPendingLabel")}
                        placeholderHint={t("photoPendingHint")}
                      />
                    </div>

                    <div className="md:col-span-7">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        {pillar.eyebrow[locale]}
                      </p>
                      <h4 className="mt-2 font-serif text-2xl text-foreground md:text-3xl">
                        {pillar.title[locale]}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {pillar.description[locale]}
                      </p>
                      <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-foreground/85">
                        {pillar.highlights[locale].map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-foreground" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* PART 3: Monochrome Editorial Statement Band (Cretivox Mask Reveal)  */}
      {/* =================================================================== */}
      <div className="border-t border-border bg-invert-bg text-invert-fg">
        <div className="mx-auto max-w-7xl px-5 py-24 text-center md:px-10 md:py-32">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="font-mono text-[11px] uppercase tracking-[0.26em] opacity-70"
          >
            {t("statementEyebrow")}
          </motion.p>

          <motion.h3
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-6 text-4xl font-bold tracking-[0.12em] sm:text-6xl md:text-7xl"
          >
            {t("statementBig")}
          </motion.h3>

          <p className="mx-auto mt-8 max-w-2xl font-serif text-xl italic leading-relaxed opacity-90 md:text-2xl">
            &ldquo;{t("statementQuote")}&rdquo;
          </p>
        </div>
      </div>

      {/* =================================================================== */}
      {/* PART 4: Certifications (Cretivox Numbered Full-Width Rows) + Skills */}
      {/* =================================================================== */}
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h3 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl">
                {t("certificationsTitle")}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                {t("certificationsSubtitle")}
              </p>
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {t("credentialsCount", {
                count: String(certificationsData.length).padStart(2, "0"),
              })}
            </p>
          </div>

          <div className="mt-12 border-t border-border">
            {certificationsData.map((cert) => {
              const hasCredentialLink = Boolean(cert.credentialUrl.trim());
              return (
                <div
                  key={cert.id}
                  className="group grid items-center gap-4 border-b border-border py-7 transition-colors hover:bg-surface/60 md:grid-cols-12 md:px-3"
                >
                  <div className="flex items-center gap-3 md:col-span-2">
                    <span className="font-mono text-xs text-muted-foreground">
                      {cert.index}
                    </span>
                    <span className="border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {cert.category[locale]}
                    </span>
                  </div>

                  <div className="md:col-span-7">
                    <h4 className="text-lg font-medium tracking-tight text-foreground md:text-2xl">
                      {cert.title[locale]}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {cert.issuer} · {cert.date[locale]}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1.5 border border-border bg-surface px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-foreground transition-colors hover:border-border-strong hover:bg-muted"
                    >
                      <Award className="h-3.5 w-3.5" />
                      {t("viewCertificate")}
                    </button>

                    {hasCredentialLink ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border border-border px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                      >
                        {t("verifyCredential")}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Technical & Operational Stack */}
          <div className="mt-20">
            <h3 className="font-serif text-3xl tracking-tight text-foreground md:text-4xl">
              {t("skillsTitle")}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground md:text-base">
              {t("skillsSubtitle")}
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {skillGroups.map((group) => (
                <div
                  key={group.id}
                  className="border border-border bg-surface p-6"
                >
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {group.title[locale]}
                  </h4>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* Certificate Preview Modal                                           */}
      {/* =================================================================== */}
      <AnimatePresence>
        {selectedCert ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title[locale]}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl border border-border bg-background p-6 text-foreground shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {selectedCert.index} · {selectedCert.issuer}
                  </p>
                  <h4 className="mt-1 text-lg font-semibold text-foreground md:text-xl">
                    {selectedCert.title[locale]}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-border bg-surface text-foreground hover:bg-muted"
                  aria-label={t("closeModal")}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <MediaFrame
                  src={selectedCert.image}
                  alt={selectedCert.title[locale]}
                  aspectClassName="aspect-[16/10]"
                  placeholderLabel={t("certificatePending")}
                  placeholderHint={t("certificatePendingHint")}
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-muted-foreground">
                  {selectedCert.date[locale]}
                </span>

                {selectedCert.credentialUrl.trim() ? (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-invert-bg px-4 py-2 font-mono text-xs uppercase tracking-wider text-invert-fg hover:opacity-85"
                  >
                    {t("verifyCredential")}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
