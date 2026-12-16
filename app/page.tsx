"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";

/* -------------------------------------------------------------------------- */
/*                                   Content                                  */
/* -------------------------------------------------------------------------- */

type Lang = "en" | "id";

const copy = {
  en: {
    nav: {
      philosophy: "Philosophy",
      ecosystem: "Ecosystem",
      principles: "Principles",
      contact: "Contact",
      cta: "Get in Touch",
    },
    hero: {
      eyebrow: "ZETILACE · EST. 2026",
      headline: ["From First Logic", "to Infinite Scale."],
      sub: "Every giant system begins with a single line of precision. We weave first-principles engineering into resilient software, applied AI, and scalable digital infrastructure.",
      ctaPrimary: "Explore Our Ecosystem",
      ctaSecondary: "View on GitHub",
    },
    philosophy: {
      index: "01 / PHILOSOPHY",
      title: "Where Algorithmic Craft Meets Zetta-Scale Architecture.",
      col1Label: "The Lace",
      col1Tag: "Precision & Structure",
      col1Body:
        "Named in tribute to Ada Lovelace, who foresaw that computing machines could weave logic into complex patterns. We treat code as architectural craft—clean, intentional, and built to endure.",
      col2Label: "The Zeti",
      col2Tag: "Scale & Velocity",
      col2Body:
        "Derived from Zetta (10²¹), representing our commitment to engineering systems that remain fast, reliable, and effortless as data, users, and complexity grow exponentially.",
    },
    ecosystem: {
      index: "02 / ECOSYSTEM",
      title: "Three Pillars. One Unified Architecture.",
      pillars: [
        {
          num: "01",
          name: "Zetilace Labs",
          focus: "Applied AI, Research & Rapid Prototyping",
          desc: "Exploring frontier models, intelligent agents, and experimental architectures to turn emerging research into practical tools.",
        },
        {
          num: "02",
          name: "Zetilace Systems",
          focus: "Core Software, Cloud & Digital Infrastructure",
          desc: "Designing and shipping production-grade platforms, developer tooling, and automated enterprise systems built for high availability.",
        },
        {
          num: "03",
          name: "Zetilace Group",
          focus: "Strategic Ventures & Partnerships",
          desc: "The organizational backbone aligning long-term capital, technical governance, and cross-industry collaborations.",
        },
      ],
    },
    principles: {
      index: "03 / PRINCIPLES",
      title: "Engineering, with intent.",
      items: [
        {
          title: "First-Principles Clarity",
          desc: "Strip away unnecessary abstraction until only essential, verifiable logic remains.",
        },
        {
          title: "Quiet Craftsmanship",
          desc: "Software should feel calm, predictable, and thoughtfully detailed—never noisy or bloated.",
        },
        {
          title: "Built for Compounding Scale",
          desc: "Every schema, API, and interface is architected on day one to handle tomorrow's magnitude.",
        },
        {
          title: "Open & Accountable",
          desc: "Grounded in transparent engineering standards, verifiable security, and human-centric utility.",
        },
      ],
    },
    contact: {
      index: "04 / COLLABORATION",
      headline: "Ready to architect what\u2019s next?",
      sub: "Whether you are exploring a technical partnership, custom system engineering, or research collaboration, our team is ready to connect.",
      button: "zetilace@gmail.com",
      copied: "Copied to clipboard",
    },
    footer: {
      tagline: "From First Logic to Infinite Scale.",
      rights: "© 2026 Zetilace. All rights reserved.",
      pillars: "Labs · Systems · Group",
    },
  },
  id: {
    nav: {
      philosophy: "Filosofi",
      ecosystem: "Ekosistem",
      principles: "Prinsip",
      contact: "Kontak",
      cta: "Hubungi Kami",
    },
    hero: {
      eyebrow: "ZETILACE · EST. 2026",
      headline: ["Dari Logika Pertama", "Menuju Skala Tanpa Batas."],
      sub: "Setiap sistem besar selalu berawal dari satu baris logika yang presisi. Kami merajut rekayasa prinsip dasar menjadi perangkat lunak, kecerdasan buatan, dan infrastruktur digital yang tangguh.",
      ctaPrimary: "Jelajahi Ekosistem Kami",
      ctaSecondary: "Lihat di GitHub",
    },
    philosophy: {
      index: "01 / FILOSOFI",
      title: "Pertemuan Ketelitian Algoritmik dan Arsitektur Skala Zetta.",
      col1Label: "The Lace",
      col1Tag: "Presisi & Struktur",
      col1Body:
        "Terinspirasi dari Ada Lovelace, yang melihat bahwa mesin komputasi dapat merajut logika menjadi pola yang kompleks. Kami memperlakukan kode sebagai karya arsitektur—bersih, berniat, dan dibangun untuk bertahan.",
      col2Label: "The Zeti",
      col2Tag: "Skala & Kecepatan",
      col2Body:
        "Berasal dari Zetta (10²¹), mencerminkan komitmen kami merancang sistem yang tetap cepat, andal, dan ringan saat data, pengguna, dan kompleksitas bertumbuh secara eksponensial.",
    },
    ecosystem: {
      index: "02 / EKOSISTEM",
      title: "Tiga Pilar dalam Satu Arsitektur Terpadu.",
      pillars: [
        {
          num: "01",
          name: "Zetilace Labs",
          focus: "AI Terapan, Riset & Prototipe Cepat",
          desc: "Mengeksplorasi model AI terdepan, agen cerdas, dan arsitektur eksperimental untuk mengubah riset menjadi solusi nyata.",
        },
        {
          num: "02",
          name: "Zetilace Systems",
          focus: "Perangkat Lunak Inti, Cloud & Infrastruktur Digital",
          desc: "Merancang dan membangun platform produksi, perkakas pengembang, serta sistem otomasi dengan keandalan tinggi.",
        },
        {
          num: "03",
          name: "Zetilace Group",
          focus: "Ventura Strategis & Kemitraan",
          desc: "Payung strategis yang menyelaraskan tata kelola teknologi, kemitraan lintas industri, dan pengembangan jangka panjang.",
        },
      ],
    },
    principles: {
      index: "03 / PRINSIP",
      title: "Rekayasa dengan tujuan.",
      items: [
        {
          title: "Kejelasan Prinsip Dasar",
          desc: "Singkirkan abstraksi yang tidak perlu hingga hanya tersisa logika esensial yang bisa diverifikasi.",
        },
        {
          title: "Ketelitian yang Tenang",
          desc: "Perangkat lunak harus terasa tenang, dapat diprediksi, dan dirancang dengan cermat—tidak bising atau berlebihan.",
        },
        {
          title: "Dibangun untuk Skala Bertumbuh",
          desc: "Setiap skema, API, dan antarmuka dirancang sejak hari pertama untuk menangani besaran masa depan.",
        },
        {
          title: "Terbuka & Bertanggung Jawab",
          desc: "Berpijak pada standar rekayasa yang transparan, keamanan yang dapat diverifikasi, dan utilitas yang manusiawi.",
        },
      ],
    },
    contact: {
      index: "04 / KOLABORASI",
      headline: "Siap merancang sistem masa depan bersama kami?",
      sub: "Baik Anda sedang menjajaki kemitraan teknis, rekayasa sistem khusus, maupun kolaborasi riset, tim kami siap terhubung.",
      button: "zetilace@gmail.com",
      copied: "Disalin ke clipboard",
    },
    footer: {
      tagline: "Dari Logika Pertama Menuju Skala Tanpa Batas.",
      rights: "© 2026 Zetilace. Seluruh hak cipta dilindungi.",
      pillars: "Labs · Systems · Group",
    },
  },
} as const;

/* -------------------------------------------------------------------------- */
/*                                UI Primitives                               */
/* -------------------------------------------------------------------------- */

function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1120px] px-6 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

function SectionIndex({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] tracking-[0.22em] text-text-secondary uppercase mb-6">
      {children}
    </p>
  );
}

function WeaveMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <pattern id="weave" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
          <path d="M0 60 L60 0 L120 60 L60 120 Z" stroke="currentColor" strokeWidth="0.8" />
          <path d="M30 30 L90 30 L90 90 L30 90 Z" stroke="currentColor" strokeWidth="0.8" />
          <path d="M60 0 L60 120 M0 60 L120 60" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
          <circle cx="60" cy="60" r="2.5" fill="currentColor" opacity="0.5" />
          <circle cx="0" cy="60" r="1.5" fill="currentColor" opacity="0.35" />
          <circle cx="120" cy="60" r="1.5" fill="currentColor" opacity="0.35" />
          <circle cx="60" cy="0" r="1.5" fill="currentColor" opacity="0.35" />
          <circle cx="60" cy="120" r="1.5" fill="currentColor" opacity="0.35" />
        </pattern>
      </defs>
      <rect width="720" height="720" fill="url(#weave)" />
      <g stroke="currentColor" strokeWidth="1" opacity="0.7">
        <path d="M180 120 L360 300 L540 120" />
        <path d="M180 600 L360 420 L540 600" />
        <path d="M120 180 L300 360 L120 540" />
        <path d="M600 180 L420 360 L600 540" />
      </g>
      <g stroke="currentColor" strokeWidth="1.2">
        <path d="M360 180 L540 360 L360 540 L180 360 Z" />
        <path d="M360 240 L480 360 L360 480 L240 360 Z" />
      </g>
      <circle cx="360" cy="360" r="5" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 17L17 7M17 7H8M17 7V16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M4.22 4.22l1.77 1.77M17.01 17.01l1.77 1.77M2.5 12H5M19 12h2.5M4.22 19.78l1.77-1.77M17.01 6.99l1.77-1.77" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3c.2 0 .4 0 .6.02A7 7 0 0 0 21 12.17c0 .21.01.41 0 .62Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GitHubIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.454-1.184-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.565 2.341 1.113 2.91.851.091-.662.35-1.113.636-1.369-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.302.098-2.714 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.412.202 2.454.1 2.714.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.816 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Page                                    */
/* -------------------------------------------------------------------------- */

const NAV_LINKS = [
  { key: "philosophy", href: "#philosophy" },
  { key: "ecosystem", href: "#ecosystem" },
  { key: "principles", href: "#principles" },
  { key: "contact", href: "#contact" },
] as const;

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = copy[lang];

  useEffect(() => {
    const storedLang = localStorage.getItem("zetilace-lang") as Lang | null;
    const storedTheme = localStorage.getItem("zetilace-theme") as "light" | "dark" | null;
    if (storedLang === "en" || storedLang === "id") setLang(storedLang);
    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
      document.documentElement.dataset.theme = storedTheme;
    } else {
      document.documentElement.dataset.theme = "light";
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("zetilace-lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("zetilace-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [lang]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText("zetilace@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:zetilace@gmail.com";
    }
  }, []);

  const navTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const logoSrc =
    theme === "dark"
      ? "/logo-with-latter-dark-transparent.png"
      : "/logo-with-latter-light-transparent.png";

  return (
    <div className="min-h-full bg-bg-primary text-text-primary font-sans">
      {/* ------------------------------------------------------------------ */}
      {/* Navigation                                                          */}
      {/* ------------------------------------------------------------------ */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "bg-bg-primary/90 backdrop-blur-[12px] border-b border-border-subtle"
            : "bg-bg-primary/70 backdrop-blur-[8px] border-b border-transparent"
        }`}
      >
        <Container className="flex items-center justify-between h-[72px] sm:h-[80px]">
          <a
            href="#top"
            className="flex items-center gap-3 shrink-0"
            aria-label="Zetilace home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Image
              src={logoSrc}
              alt="Zetilace"
              width={710}
              height={184}
              priority
              className="h-9 sm:h-10 w-auto"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a
                key={l.key}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  navTo(l.href);
                }}
                className="text-[14px] text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                {t.nav[l.key]}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <div className="flex items-center font-mono text-[11px] tracking-[0.12em] text-text-secondary">
              <button
                onClick={() => setLang("en")}
                className={`px-1.5 py-1 transition-colors ${lang === "en" ? "text-text-primary" : "hover:text-text-primary"}`}
                aria-pressed={lang === "en"}
                aria-label="Switch to English"
              >
                EN
              </button>
              <span className="text-border-subtle select-none">|</span>
              <button
                onClick={() => setLang("id")}
                className={`px-1.5 py-1 transition-colors ${lang === "id" ? "text-text-primary" : "hover:text-text-primary"}`}
                aria-pressed={lang === "id"}
                aria-label="Switch to Indonesian"
              >
                ID
              </button>
            </div>

            <button
              onClick={() => setTheme((v) => (v === "light" ? "dark" : "light"))}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-colors duration-200"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? <MoonIcon /> : <SunIcon />}
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navTo("#contact");
              }}
              className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-accent text-[#FAF9F5] text-[14px] font-medium hover:bg-accent-hover transition-colors duration-200"
            >
              {t.nav.cta}
            </a>
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-text-primary"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            <span className="relative w-5 h-4">
              <span
                className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-200 ${menuOpen ? "translate-y-[7.5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-[7.5px] h-px w-5 bg-current transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 bottom-0 h-px w-5 bg-current transition-transform duration-200 ${menuOpen ? "-translate-y-[7.5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </Container>

        {/* Mobile menu */}
        <div
          id="mobile-nav"
          className={`md:hidden border-t border-border-subtle bg-bg-primary/98 backdrop-blur-[12px] overflow-hidden transition-[max-height,opacity] duration-300 ${
            menuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 border-transparent"
          }`}
        >
          <Container className="py-6 flex flex-col gap-5">
            {NAV_LINKS.map((l) => (
              <a
                key={l.key}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  navTo(l.href);
                }}
                className="text-[15px] text-text-secondary hover:text-text-primary"
              >
                {t.nav[l.key]}
              </a>
            ))}
            <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
              <div className="flex items-center gap-4">
                <div className="flex items-center font-mono text-[11px] tracking-[0.12em] text-text-secondary">
                  <button
                    onClick={() => setLang("en")}
                    className={`px-1.5 py-1 ${lang === "en" ? "text-text-primary" : ""}`}
                    aria-pressed={lang === "en"}
                  >
                    EN
                  </button>
                  <span className="text-border-subtle">|</span>
                  <button
                    onClick={() => setLang("id")}
                    className={`px-1.5 py-1 ${lang === "id" ? "text-text-primary" : ""}`}
                    aria-pressed={lang === "id"}
                  >
                    ID
                  </button>
                </div>
                <button
                  onClick={() => setTheme((v) => (v === "light" ? "dark" : "light"))}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full text-text-secondary hover:text-text-primary hover:bg-bg-secondary"
                  aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                >
                  {theme === "light" ? <MoonIcon /> : <SunIcon />}
                </button>
              </div>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navTo("#contact");
                }}
                className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-accent text-[#FAF9F5] text-[14px] font-medium"
              >
                {t.nav.cta}
              </a>
            </div>
          </Container>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                                */}
      {/* ------------------------------------------------------------------ */}
      <main id="top" className="flex-1">
        <section className="relative pt-[136px] sm:pt-[160px] pb-20 sm:pb-28 lg:pb-32 overflow-hidden border-b border-border-subtle">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -right-24 -top-10 sm:right-[-6%] sm:top-[-2%] w-[520px] sm:w-[680px] lg:w-[820px] text-text-primary opacity-[0.07] dark:opacity-[0.09]">
              <WeaveMotif className="w-full h-auto" />
            </div>
            <div className="absolute left-[8%] top-[18%] w-[220px] h-[220px] rounded-full bg-accent/[0.035] blur-3xl" />
          </div>

          <Container className="relative">
            <div className="max-w-[860px]">
              <p className="reveal font-mono text-[11px] sm:text-[12px] tracking-[0.24em] text-text-secondary uppercase mb-8 flex items-center gap-4">
                <span className="inline-block w-8 h-px bg-accent" aria-hidden="true" />
                {t.hero.eyebrow}
              </p>

              <h1 className="reveal reveal-delay-1 font-serif text-[42px] leading-[1.06] tracking-[-0.02em] sm:text-[60px] lg:text-[76px] text-text-primary text-balance">
                <span className="block">{t.hero.headline[0]}</span>
                <span className="block text-text-secondary italic">{t.hero.headline[1]}</span>
              </h1>

              <p className="reveal reveal-delay-2 mt-8 max-w-[640px] text-[16px] sm:text-[18px] leading-[1.8] text-text-secondary">
                {t.hero.sub}
              </p>

              <div className="reveal reveal-delay-3 mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a
                  href="#ecosystem"
                  onClick={(e) => {
                    e.preventDefault();
                    navTo("#ecosystem");
                  }}
                  className="group inline-flex items-center gap-3 h-12 px-7 rounded-full bg-accent text-[#FAF9F5] text-[15px] font-medium hover:bg-accent-hover transition-colors duration-200"
                >
                  {t.hero.ctaPrimary}
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14m-6-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a
                  href="https://github.com/zetilace"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full border border-border-subtle text-text-primary text-[15px] font-medium hover:bg-bg-secondary transition-colors duration-200"
                >
                  <GitHubIcon className="w-[18px] h-[18px]" />
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </div>

            <div className="reveal reveal-delay-4 mt-16 sm:mt-20 pt-8 border-t border-border-subtle flex flex-wrap gap-x-10 gap-y-4 font-mono text-[11px] tracking-[0.14em] text-text-secondary uppercase">
              <span className="flex items-center gap-3">
                <span className="text-accent">01</span> Labs
              </span>
              <span className="flex items-center gap-3">
                <span className="text-accent">02</span> Systems
              </span>
              <span className="flex items-center gap-3">
                <span className="text-accent">03</span> Group
              </span>
              <span className="ml-auto hidden sm:inline-flex items-center gap-2 text-text-secondary/70 normal-case tracking-normal font-sans text-[13px]">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent/70" />
                Building with first principles
              </span>
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* Philosophy                                                          */}
        {/* ------------------------------------------------------------------ */}
        <section id="philosophy" className="py-24 sm:py-28 lg:py-32 border-b border-border-subtle">
          <Container>
            <div className="reveal max-w-[860px]">
              <SectionIndex>{t.philosophy.index}</SectionIndex>
              <h2 className="font-serif text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.12] tracking-[-0.02em] text-text-primary text-balance">
                {t.philosophy.title}
              </h2>
            </div>

            <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0">
              <div className="reveal reveal-delay-1 md:pr-12 lg:pr-16 md:border-r md:border-border-subtle">
                <div className="flex items-baseline gap-3 mb-5">
                  <span className="font-serif text-[28px] sm:text-[32px] text-text-primary tracking-[-0.01em]">
                    {t.philosophy.col1Label}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                    {t.philosophy.col1Tag}
                  </span>
                </div>
                <p className="text-[16px] sm:text-[17px] leading-[1.85] text-text-secondary max-w-[480px]">
                  {t.philosophy.col1Body}
                </p>
                <div className="mt-8 flex items-center gap-3 text-text-secondary/60" aria-hidden="true">
                  <span className="block h-px w-10 bg-border-subtle" />
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase">Ada Lovelace</span>
                </div>
              </div>

              <div className="reveal reveal-delay-2 md:pl-12 lg:pl-16">
                <div className="flex items-baseline gap-3 mb-5">
                  <span className="font-serif text-[28px] sm:text-[32px] text-text-primary tracking-[-0.01em]">
                    {t.philosophy.col2Label}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                    {t.philosophy.col2Tag}
                  </span>
                </div>
                <p className="text-[16px] sm:text-[17px] leading-[1.85] text-text-secondary max-w-[480px]">
                  {t.philosophy.col2Body}
                </p>
                <div className="mt-8 flex items-center gap-3 text-text-secondary/60" aria-hidden="true">
                  <span className="block h-px w-10 bg-border-subtle" />
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase">
                    10<sup className="text-[8px] ml-[1px]">21</sup> &middot; Zetta
                  </span>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* Ecosystem                                                           */}
        {/* ------------------------------------------------------------------ */}
        <section id="ecosystem" className="py-24 sm:py-28 lg:py-32 bg-bg-secondary border-b border-border-subtle">
          <Container>
            <div className="reveal max-w-[820px]">
              <SectionIndex>{t.ecosystem.index}</SectionIndex>
              <h2 className="font-serif text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.12] tracking-[-0.02em] text-text-primary text-balance">
                {t.ecosystem.title}
              </h2>
            </div>

            <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 border border-border-subtle rounded-2xl overflow-hidden bg-border-subtle gap-px">
              {t.ecosystem.pillars.map((p, i) => (
                <article
                  key={p.num}
                  className={`reveal ${i === 1 ? "reveal-delay-1" : i === 2 ? "reveal-delay-2" : ""} bg-bg-secondary p-8 sm:p-9 flex flex-col min-h-[280px] sm:min-h-[320px] group`}
                >
                  <div className="flex items-start justify-between gap-4 mb-10">
                    <span className="font-mono text-[12px] tracking-[0.16em] text-accent">
                      {p.num}
                    </span>
                    <ArrowIcon className="w-5 h-5 text-text-secondary/40 group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-serif text-[28px] sm:text-[30px] tracking-[-0.01em] text-text-primary mb-2">
                      {p.name}
                    </h3>
                    <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-text-secondary/90 mb-5 leading-relaxed">
                      {p.focus}
                    </p>
                    <p className="text-[15px] leading-[1.8] text-text-secondary">
                      {p.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* Principles                                                          */}
        {/* ------------------------------------------------------------------ */}
        <section id="principles" className="py-24 sm:py-28 lg:py-32 border-b border-border-subtle">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="reveal lg:col-span-4">
                <SectionIndex>{t.principles.index}</SectionIndex>
                <h2 className="font-serif text-[34px] sm:text-[42px] leading-[1.15] tracking-[-0.02em] text-text-primary text-balance">
                  {t.principles.title}
                </h2>
                <p className="mt-6 text-[15px] leading-[1.8] text-text-secondary max-w-[320px]">
                  {lang === "en"
                    ? "A small set of rules we refuse to compromise."
                    : "Seperangkat prinsip yang tidak kami tawar."}
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="border-t border-border-subtle">
                  {t.principles.items.map((item, i) => (
                    <div
                      key={item.title}
                      className={`reveal ${i > 0 ? `reveal-delay-${Math.min(i, 4)}` : ""} grid grid-cols-[auto_1fr] sm:grid-cols-[56px_minmax(180px,280px)_1fr] gap-x-5 sm:gap-x-8 gap-y-2 py-7 sm:py-8 border-b border-border-subtle items-start`}
                    >
                      <span className="font-mono text-[11px] tracking-[0.14em] text-accent pt-1.5">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-sans text-[17px] sm:text-[18px] font-medium tracking-[-0.01em] text-text-primary leading-snug">
                        {item.title}
                      </h3>
                      <p className="col-start-2 sm:col-start-3 text-[15px] leading-[1.8] text-text-secondary max-w-[520px]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* Contact                                                             */}
        {/* ------------------------------------------------------------------ */}
        <section id="contact" className="py-24 sm:py-28 lg:py-32">
          <Container>
            <div className="reveal relative overflow-hidden rounded-2xl bg-[#191919] text-[#FAF9F5] px-8 py-14 sm:px-14 sm:py-16 lg:px-16 lg:py-20">
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute -right-16 -top-16 w-[420px] sm:w-[520px] text-[#FAF9F5] opacity-[0.06]">
                  <WeaveMotif className="w-full h-auto" />
                </div>
                <div className="absolute left-0 top-0 h-full w-px bg-[#D97757]/30" />
              </div>

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
                <div className="lg:col-span-8">
                  <p className="font-mono text-[11px] tracking-[0.22em] text-[#A39F96] uppercase mb-6">
                    {t.contact.index}
                  </p>
                  <h2 className="font-serif text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.02em] text-[#FAF9F5] max-w-[760px] text-balance">
                    {t.contact.headline}
                  </h2>
                  <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.85] text-[#CFCAC2] max-w-[600px]">
                    {t.contact.sub}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <div className="flex flex-col items-start gap-4">
                    <button
                      onClick={handleCopyEmail}
                      className="group inline-flex items-center gap-3 h-12 px-7 rounded-full bg-accent text-[#FAF9F5] text-[15px] font-medium hover:bg-accent-hover transition-colors duration-200"
                    >
                      <span>{t.contact.button}</span>
                      <svg
                        className="w-4 h-4 opacity-80"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                      >
                        <rect x="9" y="9" width="11" height="11" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    </button>
                    <div className="h-5 pl-1" aria-live="polite">
                      <span
                        className={`inline-block font-mono text-[11px] tracking-[0.08em] text-[#D97757] transition-opacity duration-300 ${
                          copied ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        {t.contact.copied}
                      </span>
                    </div>
                    <a
                      href="mailto:zetilace@gmail.com"
                      className="font-mono text-[11px] tracking-[0.1em] text-[#A39F96] hover:text-[#FAF9F5] transition-colors underline underline-offset-4 decoration-[#5C5A55]"
                    >
                      {lang === "en" ? "Open in mail app" : "Buka di aplikasi email"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      {/* ------------------------------------------------------------------ */}
      {/* Footer                                                              */}
      {/* ------------------------------------------------------------------ */}
      <footer className="border-t border-border-subtle bg-bg-primary">
        <Container className="py-10 sm:py-12">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
            <div className="max-w-[340px]">
              <Image
                src={logoSrc}
                alt="Zetilace"
                width={710}
                height={184}
                className="h-9 sm:h-10 w-auto mb-5"
              />
              <p className="text-[15px] leading-[1.75] text-text-secondary font-serif italic tracking-[-0.01em]">
                {t.footer.tagline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-text-secondary/70 mb-4">
                  Navigate
                </p>
                <ul className="space-y-3">
                  {NAV_LINKS.map((l) => (
                    <li key={l.key}>
                      <a
                        href={l.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navTo(l.href);
                        }}
                        className="text-[14px] text-text-secondary hover:text-text-primary transition-colors"
                      >
                        {t.nav[l.key]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-text-secondary/70 mb-4">
                  Connect
                </p>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="https://github.com/zetilace"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                    >
                      GitHub
                      <ArrowIcon className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://linkedin.com/company/zetilace"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                    >
                      LinkedIn
                      <ArrowIcon className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/zetilace"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                    >
                      Instagram
                      <ArrowIcon className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:zetilace@gmail.com"
                      className="text-[14px] text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
                    >
                      Email
                      <ArrowIcon className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-[13px] text-text-secondary">{t.footer.rights}</p>
            <p className="font-mono text-[11px] tracking-[0.14em] text-text-secondary/80">
              {t.footer.pillars}
            </p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
