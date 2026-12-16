# ZETILACE — Company Profile Website Specification & Design System

## 1. Brand Overview & Core Identity
- **Brand Name:** Zetilace
- **Tagline:** From First Logic to Infinite Scale.
- **Core Philosophy:** Inspired by Ada Lovelace’s foundational elegance in crafting the world’s first algorithm ("weaving algebraic patterns just as the Jacquard loom weaves flowers and leaves") combined with Zetta-scale ($10^{21}$) computational architecture. Zetilace turns first-principles engineering into resilient software, AI, and scalable digital infrastructure.
- **Brand Personality:** Calm, intellectual, architectural, minimalist, warm, and high-craft (inspired by Anthropic / Claude's editorial aesthetic rather than loud, neon-heavy SaaS clichés).
- **Official Links & Handles:**
  - Website: `https://zetilace.com` (fallback: `zetilace.id`)
  - Email: `hello@zetilace.com`
  - GitHub: `https://github.com/zetilace`
  - LinkedIn: `https://linkedin.com/company/zetilace`
  - Instagram: `@zetilace`

---

## 2. Visual Design System & Tokens

### Color Palette (Warm Editorial Minimalism)
Use a warm, paper-like light mode as the default experience, with an optional dark mode toggle that matches the brand's dual-mode logo system.

- **Light Mode (Default):**
  - `--bg-primary`: `#FAF9F5` (Warm Parchment — main page background)
  - `--bg-secondary`: `#F3F0EA` (Soft Sand — cards, subtle containers, code blocks)
  - `--bg-elevated`: `#FFFFFF` (Pure Ivory — interactive hover surfaces)
  - `--text-primary`: `#191919` (Deep Warm Charcoal — headlines and primary body)
  - `--text-secondary`: `#5C5A55` (Warm Slate — descriptions, captions, metadata)
  - `--accent-primary`: `#D97757` (Terracotta — primary CTAs, active indicators, key highlights)
  - `--accent-hover`: `#C46546` (Deep Terracotta — button hover state)
  - `--border-subtle`: `#E5E0D8` (Warm Hairline — 1px structural dividers and card borders)

- **Dark Mode (Optional Toggle):**
  - `--bg-primary`: `#141413` (Obsidian Charcoal — main background)
  - `--bg-secondary`: `#1E1E1C` (Elevated Charcoal — cards and containers)
  - `--text-primary`: `#FAF9F5` (Warm Ivory — headlines and primary text)
  - `--text-secondary`: `#A39F96` (Muted Stone — secondary copy)
  - `--accent-primary`: `#D97757` (Terracotta — consistent accent across modes)
  - `--border-subtle`: `#2C2B29` (Dark Hairline — subtle dividers)

### Typography
- **Display / Editorial Headlines:** `Instrument Serif` or `Newsreader` (Google Fonts) — evokes literary & scientific heritage (Ada Lovelace), tight tracking (`-0.02em`), regular/medium weight (`400`–`500`).
- **UI & Body Copy:** `Inter` or `Plus Jakarta Sans` — clean, readable geometric sans-serif (`400`, `500`, `600`).
- **Technical Labels / Indices / Code:** `JetBrains Mono` — used sparingly for section indices (`01 / PHILOSOPHY`), architectural tags, and system specs.

### Logo Usage Rules
- **Logo Mark:** Geometric folded-ribbon "Z" monogram paired with clean geometric sans-serif wordmark `Zetilace`.
- Place `/public/logo-light.png` (Charcoal `#191919` + Terracotta `#D97757`) on `#FAF9F5` backgrounds, and `/public/logo-dark.png` (Terracotta `#D97757` + Ivory `#FAF9F5`) on `#141413` backgrounds.
- Keep generous clear space around the logo; never add drop shadows, glows, or bevels.

---

## 3. Page Architecture & Section Copy (Bilingual EN / ID Ready)

Build a single-page flagship company profile (with smooth anchor navigation and an `EN / ID` language switcher, defaulting to English or Indonesian per user preference).

### Section 0: Navigation Bar
- **Left:** Zetilace horizontal logo (`height: 28px`).
- **Center Links:** `Philosophy` (`#philosophy`), `Ecosystem` (`#ecosystem`), `Principles` (`#principles`), `Contact` (`#contact`).
- **Right:** Minimal `EN | ID` switcher + subtle theme toggle + primary pill/rounded button `Get in Touch` (`#D97757` background, `#FAF9F5` text).
- **Style:** Sticky header with `backdrop-filter: blur(12px)`, `rgba(250, 249, 245, 0.85)`, bottom `1px solid #E5E0D8`.

### Section 1: Hero Section
- **Eyebrow (`JetBrains Mono`):** `ZETILACE · EST. 2026`
- **Headline (EN):** `From First Logic to Infinite Scale.`
- **Headline (ID):** `Dari Logika Pertama Menuju Skala Tanpa Batas.`
- **Subheadline (EN):** `Every giant system begins with a single line of precision. We weave first-principles engineering into resilient software, applied AI, and scalable digital infrastructure.`
- **Subheadline (ID):** `Setiap sistem besar selalu berawal dari satu baris logika yang presisi. Kami merajut rekayasa prinsip dasar menjadi perangkat lunak, kecerdasan buatan, dan infrastruktur digital yang tangguh.`
- **CTAs:**
  - Primary: `Explore Our Ecosystem` -> scrolls to `#ecosystem`
  - Secondary (Ghost/Bordered): `View on GitHub` -> `https://github.com/zetilace`
- **Visual Accent:** A subtle, interactive or animated SVG geometric woven-lattice / folded-ribbon wireframe motif on the right or background with ultra-low opacity (`8%–12%`), representing algorithmic weaving.

### Section 2: Philosophy & Origin (`#philosophy`)
- **Index:** `01 / PHILOSOPHY`
- **Title (EN):** `Where Algorithmic Craft Meets Zetta-Scale Architecture.`
- **Title (ID):** `Pertemuan Ketelitian Algoritmik dan Arsitektur Skala Zetta.`
- **Two-Column Narrative:**
  - **Column 1 — The Lace (Precision & Structure):** Named in tribute to Ada Lovelace, who foresaw that computing machines could weave logic into complex patterns. We treat code as architectural craft—clean, intentional, and built to endure.
  - **Column 2 — The Zeti (Scale & Velocity):** Derived from *Zetta* ($10^{21}$), representing our commitment to engineering systems that remain fast, reliable, and effortless as data, users, and complexity grow exponentially.

### Section 3: The Zetilace Ecosystem (`#ecosystem`)
- **Index:** `02 / ECOSYSTEM`
- **Title (EN):** `Three Pillars. One Unified Architecture.`
- **Title (ID):** `Tiga Pilar dalam Satu Arsitektur Terpadu.`
- **3-Column Bento Grid (`1px solid #E5E0D8`, `#F3F0EA` surface, `16px` radius, `32px` padding):**
  1. **`01` · Zetilace Labs**
     - *Focus:* Applied AI, Research & Rapid Prototyping
     - *Description (EN):* Exploring frontier models, intelligent agents, and experimental architectures to turn emerging research into practical tools.
     - *Description (ID):* Mengeksplorasi model AI terapan, agen cerdas, dan arsitektur eksperimental untuk mengubah riset menjadi solusi nyata.
  2. **`02` · Zetilace Systems**
     - *Focus:* Core Software, Cloud & Digital Infrastructure
     - *Description (EN):* Designing and shipping production-grade platforms, developer tooling, and automated enterprise systems built for high availability.
     - *Description (ID):* Merancang dan membangun platform produksi, perkakas pengembang, serta sistem otomasi dengan keandalan tinggi.
  3. **`03` · Zetilace Group**
     - *Focus:* Strategic Ventures & Partnerships
     - *Description (EN):* The organizational backbone aligning long-term capital, technical governance, and cross-industry collaborations.
     - *Description (ID):* Payung strategis yang menyelaraskan tata kelola teknologi, kemitraan lintas industri, dan pengembangan jangka panjang.

### Section 4: Engineering Principles (`#principles`)
- **Index:** `03 / PRINCIPLES`
- **Clean Editorial List (4 horizontal rows separated by `1px solid #E5E0D8`):**
  1. **First-Principles Clarity:** Strip away unnecessary abstraction until only essential, verifiable logic remains.
  2. **Quiet Craftsmanship:** Software should feel calm, predictable, and thoughtfully detailed—never noisy or bloated.
  3. **Built for Compounding Scale:** Every schema, API, and interface is architected on day one to handle tomorrow's magnitude.
  4. **Open & Accountable:** Grounded in transparent engineering standards, verifiable security, and human-centric utility.

### Section 5: Collaboration & Contact CTA (`#contact`)
- **Container:** Warm Charcoal (`#191919`) card with Warm Ivory (`#FAF9F5`) text and Terracotta (`#D97757`) accent button—creating high visual contrast before the footer.
- **Headline (EN):** `Ready to architect what’s next?`
- **Headline (ID):** `Siap merancang sistem masa depan bersama kami?`
- **Subtext:** `Whether you are exploring a technical partnership, custom system engineering, or research collaboration, our team is ready to connect.`
- **Action:** Button `hello@zetilace.com` (with one-click copy-to-clipboard toast feedback + `mailto:` link).

### Section 6: Footer
- **Layout:** Minimal 2-row editorial footer on `#FAF9F5` with top border `#E5E0D8`.
- **Top Row:** Zetilace Logo + short tagline (`From First Logic to Infinite Scale.`) on the left; navigation & social links (`GitHub`, `LinkedIn`, `Instagram`, `Email`) on the right.
- **Bottom Row:** `© 2026 Zetilace. All rights reserved.` on the left; `Labs · Systems · Group` on the right.

---

## 4. Technical & UI/UX Implementation Rules
- **Recommended Stack:** Next.js (App Router) or React + Vite, TypeScript, Tailwind CSS, Lucide Icons, and Framer Motion (subtle opacity + `12px` upward fade reveals only; avoid bouncy or aggressive animations).
- **Spacing & Rhythm:** Generous vertical section padding (`96px` to `128px` on desktop, `64px` on mobile) and max container width `1120px` centered.
- **Strict Visual Guardrails:**
  - NO generic stock photos of handshakes or server racks.
  - NO neon purple/blue gradients, glassmorphism clutter, or heavy drop shadows.
  - Rely on crisp typography, `1px` hairline borders, warm paper contrast (`#FAF9F5` vs `#F3F0EA`), and restrained Terracotta (`#D97757`) accents.