"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import MediaFrame from "@/components/ui/media-frame";
import { timelineItems, type TimelineCategory } from "@/data/projects";
import type { Locale } from "@/i18n/routing";

type FilterValue = "all" | TimelineCategory;

export default function Projects() {
  const t = useTranslations("Projects");
  const locale = useLocale() as Locale;
  const [filter, setFilter] = useState<FilterValue>("all");

  const filterOptions: { value: FilterValue; label: string }[] = [
    { value: "all", label: t("filterAll") },
    { value: "work", label: t("filterWork") },
    { value: "project", label: t("filterProject") },
    { value: "organization", label: t("filterOrganization") },
  ];

  const categoryLabels: Record<TimelineCategory, string> = {
    work: t("filterWork"),
    project: t("filterProject"),
    organization: t("filterOrganization"),
  };

  const filteredItems =
    filter === "all"
      ? timelineItems
      : timelineItems.filter((item) => item.category === filter);

  return (
    <section id="projects" className="border-b border-border py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Header & Filters */}
        <div className="flex flex-col justify-between gap-8 border-b border-border pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              {t("eyebrow")}
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-foreground sm:text-5xl md:text-6xl">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {t("subtitle")}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Timeline filter"
            className="flex flex-wrap gap-2"
          >
            {filterOptions.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.value)}
                  className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    active
                      ? "border-foreground bg-invert-bg text-invert-fg font-semibold"
                      : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical Editorial Timeline */}
        {filteredItems.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground">
            {t("emptyFilter")}
          </p>
        ) : (
          <div className="relative mt-14 space-y-10 border-l border-border pl-6 md:ml-4 md:pl-10">
            {filteredItems.map((item, idx) => {
              const hasGithub = Boolean(item.githubUrl.trim());
              const hasDemo = Boolean(item.demoUrl.trim());
              const showMediaSlot =
                item.category === "project" || Boolean(item.image.trim());

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="group relative border border-border bg-surface p-6 transition-colors hover:border-border-strong md:p-8"
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute top-8 -left-[31px] h-3 w-3 rounded-full border-2 border-background bg-foreground md:-left-[47px]"
                  />

                  <div className="grid gap-8 lg:grid-cols-12">
                    {/* Left Metadata Column */}
                    <div className="lg:col-span-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="border border-border bg-background px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground">
                          {categoryLabels[item.category]}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {item.period[locale]}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                        {item.title[locale]}
                      </h3>
                      <p className="mt-1 font-serif text-lg italic text-muted-foreground">
                        {item.organization[locale]}
                      </p>

                      {/* Action Links */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {hasGithub ? (
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground transition-colors hover:border-border-strong"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" />
                            {t("viewGithub")}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ) : null}

                        {hasDemo ? (
                          <a
                            href={item.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-invert-bg px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-invert-fg transition-opacity hover:opacity-85"
                          >
                            {t("viewDemo")}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ) : null}

                        {!hasGithub && !hasDemo && item.category === "project" ? (
                          <span className="inline-flex items-center border border-dashed border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            {t("linkPending")}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    {/* Right Content Column */}
                    <div
                      className={
                        showMediaSlot ? "lg:col-span-5" : "lg:col-span-8"
                      }
                    >
                      <p className="text-sm leading-relaxed text-foreground/90 md:text-base">
                        {item.description[locale]}
                      </p>

                      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                        {item.points[locale].map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Optional Visual Preview Column */}
                    {showMediaSlot ? (
                      <div className="lg:col-span-3">
                        <MediaFrame
                          src={item.image}
                          alt={item.title[locale]}
                          aspectClassName="aspect-[4/3]"
                          placeholderLabel={t("previewPending")}
                          placeholderHint={t("previewPendingHint")}
                        />
                      </div>
                    ) : null}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
