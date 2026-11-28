"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { profileData } from "@/data/profile";

export default function Contact() {
  const t = useTranslations("Contact");
  const [copied, setCopied] = useState(false);

  const { email, whatsappUrl, whatsappDisplay, linkedinUrl, githubUrl } =
    profileData.contact;

  const handleCopyEmail = async () => {
    if (!email.trim()) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const channels = [
    {
      id: "email",
      label: t("emailLabel"),
      value: email.trim(),
      href: email.trim() ? `mailto:${email.trim()}` : "",
      isExternal: false,
    },
    {
      id: "whatsapp",
      label: t("whatsappLabel"),
      value: whatsappDisplay.trim() || (whatsappUrl.trim() ? "WhatsApp" : ""),
      href: whatsappUrl.trim(),
      isExternal: true,
    },
    {
      id: "linkedin",
      label: t("linkedinLabel"),
      value: linkedinUrl.trim(),
      href: linkedinUrl.trim(),
      isExternal: true,
    },
    {
      id: "github",
      label: t("githubLabel"),
      value: githubUrl.trim(),
      href: githubUrl.trim(),
      isExternal: true,
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              {t("eyebrow")}
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-foreground sm:text-5xl md:text-6xl">
              {t("title")}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              {t("description")}
            </p>
          </div>

          {/* Right Structured Contact Rows */}
          <div className="border-t border-border lg:col-span-6">
            {channels.map((channel) => {
              const isConfigured = Boolean(channel.href);
              return (
                <div
                  key={channel.id}
                  className="flex flex-col justify-between gap-3 border-b border-border py-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {channel.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {isConfigured ? channel.value : t("notConfigured")}
                    </p>
                  </div>

                  {isConfigured ? (
                    <div className="flex items-center gap-2">
                      {channel.id === "email" ? (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 border border-border bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground transition-colors hover:border-border-strong hover:bg-muted"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              {t("copied")}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              {t("copyEmail")}
                            </>
                          )}
                        </button>
                      ) : null}

                      <a
                        href={channel.href}
                        target={channel.isExternal ? "_blank" : undefined}
                        rel={
                          channel.isExternal ? "noopener noreferrer" : undefined
                        }
                        className="inline-flex items-center gap-1 bg-invert-bg px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-invert-fg transition-opacity hover:opacity-85"
                      >
                        {t("openLink")}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
