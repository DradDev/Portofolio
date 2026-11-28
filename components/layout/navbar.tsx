"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import ThemeToggle from "@/components/ui/theme-toggle";
import LanguageToggle from "@/components/ui/language-toggle";
import { profileData } from "@/data/profile";

export default function Navbar() {
  const t = useTranslations("Nav");
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const lastScrollY = useRef(0);

  const navLinks = [
    { id: "home", label: t("home"), href: "#home" },
    { id: "about", label: t("about"), href: "#about" },
    { id: "projects", label: t("projects"), href: "#projects" },
    { id: "contact", label: t("contact"), href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 80 || isOpen) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  useEffect(() => {
    const sectionIds = ["home", "about", "projects", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <motion.header
      initial={{ y: 0, opacity: 1 }}
      animate={{
        y: isVisible ? 0 : "-100%",
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.28, ease: "easeInOut" }}
      className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        {/* Desktop Left Navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative font-mono text-[11px] tracking-[0.16em] transition-colors ${
                  isActive
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {isActive ? (
                  <span className="absolute -bottom-1 left-0 h-[1.5px] w-full bg-foreground" />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Center Wordmark (Left on Mobile) */}
        <a
          href="#home"
          className="text-sm font-bold tracking-[0.18em] text-foreground md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          {profileData.brandWordmark}
        </a>

        {/* Desktop Right Controls */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
          <ThemeToggle />
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center border border-border bg-surface text-foreground"
            aria-label={isOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen ? (
        <div className="border-t border-border bg-background px-5 py-6 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {navLinks.map((link, idx) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between border-b border-border pb-3 font-mono text-xs tracking-[0.18em] text-foreground"
              >
                <span>{link.label}</span>
                <span className="text-muted-foreground">0{idx + 1}</span>
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </motion.header>
  );
}
