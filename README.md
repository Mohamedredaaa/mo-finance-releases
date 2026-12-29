<div align="center">

<img src="screenshots/hero-banner.png" alt="Mo-Finance — Offline-First Personal & Multi-Family Financial Ledger" width="100%" />

<br />
<br />

# Mo-Finance

**Offline-First Personal & Multi-Family Financial Platform for Android**  
*الإدارة المالية الشخصية والعائلية بخصوصية كاملة ومزامنة لحظية أوفلاين-أولاً*

<p>
  <a href="https://mohamedredaaa.github.io/mo-finance-releases/">
    <img src="https://img.shields.io/badge/Interactive_Showcase-GitHub_Pages-0F4D3A?style=for-the-badge&logo=githubpages&logoColor=white" alt="Interactive Showcase Page" />
  </a>
  <a href="https://github.com/Mohamedredaaa/mo-finance-releases/releases/latest">
    <img src="https://img.shields.io/badge/Download_Android_APK-Latest_Release-B0832A?style=for-the-badge&logo=android&logoColor=white" alt="Download Latest APK" />
  </a>
  <a href="https://myfinance-eg.vercel.app">
    <img src="https://img.shields.io/badge/Live_Web_Portal-myfinance--eg.vercel.app-1D7A4B?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Web Portal" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Kotlin-2.3.20-7F52FF?style=flat-square&logo=kotlin&logoColor=white" alt="Kotlin 2.3.20" />
  <img src="https://img.shields.io/badge/Jetpack_Compose-Material_3-4285F4?style=flat-square&logo=jetpackcompose&logoColor=white" alt="Jetpack Compose Material 3" />
  <img src="https://img.shields.io/badge/Android-API_26–36-3DDC84?style=flat-square&logo=android&logoColor=white" alt="Android API 26-36" />
  <img src="https://img.shields.io/badge/Backend-Supabase_Postgres_+_RLS-3ECF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase Postgres RLS" />
  <img src="https://img.shields.io/badge/Unit_Tests-456_Passing_(3_Flavors)-1D7A4B?style=flat-square&logo=junit5&logoColor=white" alt="456 Unit Tests Passing" />
  <img src="https://img.shields.io/badge/Compose_E2E-4%2F4_Passing-1D7A4B?style=flat-square&logo=checkmarx&logoColor=white" alt="Compose E2E Passing" />
  <img src="https://img.shields.io/badge/Distribution-Play_%7C_Direct_%7C_FOSS-0F4D3A?style=flat-square" alt="3 Distribution Flavors" />
</p>

<p>
  <a href="https://mohamedredaaa.github.io/mo-finance-releases/">Live Interactive Showcase</a> •
  <a href="#screenshots-showcase">Screenshots</a> •
  <a href="#key-engineering-strengths">Engineering Strengths</a> •
  <a href="#system-architecture">Architecture</a> •
  <a href="#tech-stack--engineering-metrics">Tech Stack</a> •
  <a href="#download--in-app-updates">Download APK</a> •
  <a href="#ملخص-المشروع-بالعربية">العربية</a>
</p>

</div>

---

## About Mo-Finance

**Mo-Finance** is a production-grade, native Android (Jetpack Compose) financial management platform built around **strict personal privacy** paired with **real-time multi-family collaboration**. Engineered for real Egyptian and regional household workflows, it unifies multi-currency personal wallets, budgets, debts, savings, and on-device smart expense categorization with shared family wealth modules rarely served well by generic finance apps: **Zakat with live Gold/Silver/FX pricing**, **agricultural land ownership & rent custody (Feddan / Qirat / Sahm)**, and **Wedding Nuqta mutual ledgers** with notebook scanning.

> **Repository Role:** This public repository is the official home of the **Mo-Finance Interactive Showcase ([GitHub Pages](https://mohamedredaaa.github.io/mo-finance-releases/))**, **verified Android release binaries (`Mo-Finance.apk`)**, and **SHA-256 in-app update manifests (`version-release.json`)**. Application source code is maintained in a separate private engineering repository.

---

## Screenshots Showcase

> Every screen below is a **real, unedited capture** from Android 16 (`medium_phone`, 1280×2856) verified by Mo-Finance's automated Compose E2E suite. Explore them interactively with live demos at [**mohamedredaaa.github.io/mo-finance-releases**](https://mohamedredaaa.github.io/mo-finance-releases/).

### 1. Core Personal Finance & On-Device Intelligence

<table>
  <tr>
    <td align="center" width="25%">
      <img src="screenshots/01-dashboard-light.png" width="210" alt="Dashboard Light Mode" /><br />
      <sub><b>Dashboard Hero (Light)</b><br />Total balance, explicit Cash vs. Banks pills, Period Net &amp; KPIs</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/03-quick-add-smart-cat.png" width="210" alt="Quick Add with Auto-Categorization" /><br />
      <sub><b>Offline Auto-Categorization</b><br />Typing details auto-selects category (<code>تلقائي</code>) in &lt;1ms</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/04-transactions-ledger.png" width="210" alt="Distilled Transactions Ledger" /><br />
      <sub><b>Distilled Ledger</b><br />Collapsible search, bulk entry &amp; selective family sharing</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/05-calendar-range-filter.png" width="210" alt="Unified Calendar Range Filter" /><br />
      <sub><b>Unified Mini-Calendar</b><br />1-tap presets + single day &amp; guided 2-step From → To range</sub>
    </td>
  </tr>
</table>

### 2. Multi-Family Collaboration & Regional Wealth Modules

<table>
  <tr>
    <td align="center" width="25%">
      <img src="screenshots/07-family-hub.png" width="210" alt="Multi-Family Hub" /><br />
      <sub><b>Multi-Family Hub</b><br />Shared Zakat pool, lands rent custody &amp; Nuqta pillars</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/09-zakat-live-rates.png" width="210" alt="Zakat Calculator with Live Market Rates" /><br />
      <sub><b>Zakat &amp; Live Market Rates</b><br />Auto-refreshing 24K/21K/18K Gold, Silver, USD &amp; SAR Nisab</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/10-lands-rentals.png" width="210" alt="Agricultural Lands and Rentals" /><br />
      <sub><b>Agricultural Lands</b><br />Exact Feddan/Qirat/Sahm splits, contracts &amp; tenant tracking</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/11-wedding-nuqta.png" width="210" alt="Wedding Nuqta Mutual Ledger" /><br />
      <sub><b>Wedding Nuqta</b><br />Mutual balance bar, bulk entry, Excel import &amp; notebook scan</sub>
    </td>
  </tr>
</table>

### 3. Analytics, Quotas, Security & Zero-SMS Capture

<table>
  <tr>
    <td align="center" width="25%">
      <img src="screenshots/06-analytics-donut.png" width="210" alt="Expense Donut and Anomaly Detection" /><br />
      <sub><b>Analytics &amp; Anomalies</b><br />Distinct-color category donut, ranked bars &amp; ≥1.8× alerts</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/08-family-quota-switcher.png" width="210" alt="Family Switcher with 3-Family Quota" /><br />
      <sub><b>Family Switcher &amp; Quotas</b><br />Create up to 3 families, join up to 10 with instant/approval modes</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/12-biometric-pin-lock.png" width="210" alt="Biometric and PIN Security Gate" /><br />
      <sub><b>App &amp; Per-Family Lock</b><br />4/6-digit PBKDF2 PIN + Android BiometricPrompt gate</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/13-bank-autocapture.png" width="210" alt="On-Device Bank Notification Auto-Capture" /><br />
      <sub><b>Bank Auto-Capture</b><br />NBE, Banque Misr, CIB, InstaPay &amp; Vodafone Cash — zero SMS perm</sub>
    </td>
  </tr>
</table>

<details>
<summary><b>More Screens: Deep Forest Dark Mode &amp; 1.3× Large Font Accessibility</b></summary>
<br />
<table>
  <tr>
    <td align="center" width="25%">
      <img src="screenshots/02-dashboard-dark.png" width="210" alt="Dashboard Dark Mode" /><br />
      <sub><b>Deep Forest Dark Mode</b><br />WCAG AA verified emerald &amp; gold tokens across every surface</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/14-transactions-dark.png" width="210" alt="Transactions Dark Mode" /><br />
      <sub><b>Transactions (Dark)</b><br />Crisp semantic +/- tints and hairline contrast</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/15-quick-add-dark.png" width="210" alt="Quick Add Dark Mode" /><br />
      <sub><b>Quick Add (Dark)</b><br />Color-coded expense/income sheet with icon category pills</sub>
    </td>
    <td align="center" width="25%">
      <img src="screenshots/16-accessibility-large-font.png" width="210" alt="1.3x Dynamic Font Scale" /><br />
      <sub><b>1.3× Large Font Scale</b><br />Auto-stacks hero metrics &amp; wraps pills with zero clipping</sub>
    </td>
  </tr>
</table>
</details>

---

## Key Engineering Strengths

- **Offline-First Delta Sync Engine:** Instant optimistic writes to **SQLite v4 (WAL)** backed by a durable FIFO `SyncOutbox`, smart batch compaction (up to **30 operations in 1 `rpc_push_batch`** call), lightweight `rpc_sync_head` idle short-circuiting, optimistic concurrency conflict resolution, mutex-serialized JWT token refresh, and WebSocket Realtime sync.
- **Zero-Trust Multi-Tenant Security:** Full **PostgreSQL Row-Level Security (RLS)** isolating personal wallets and ledgers from family spaces by default, explicit per-member read-only sharing (`المشاركة مع العيلة`), atomic `SECURITY DEFINER` financial RPCs with idempotency keys, deterministic advisory locks on family quotas (**max 3 created / 10 active / 30 members**), and rolling `PT429` anti-flood & brute-force rate limiting.
- **On-Device Arabic & English Smart Categorization (`<1ms`):** 3-tier offline classifier combining Arabic prefix-aware custom category matching, personal ledger history learning with whole-phrase boundary guards, and a comprehensive Egyptian Arabic + English vocabulary across Quick Add, Bulk Entry, CSV import, and Bank Auto-Capture.
- **Zero-SMS Bank Notification Capture & Biometric Lock:** Opt-in local `NotificationListenerService` parses alerts from NBE, Banque Misr, CIB, InstaPay, and Vodafone Cash entirely on-device without requesting `READ_SMS`, paired with PBKDF2-salted 4/6-digit PINs and Android `BiometricPrompt` for both app-wide and per-family locks.
- **Exact Regional Financial Math:** Integer **piasters (`Long`)** for zero floating-point drift, exact Egyptian agricultural land math (**1 Feddan = 24 Qirat = 576 Sahm**), multi-currency Zakat with **15-minute edge-cached live Gold/Silver/USD/SAR rates**, and mutual Wedding Nuqta ledgers with Excel import and opt-in Gemini Vision notebook scanning.
- **WCAG AA Bilingual Craft & Multi-Channel CI:** Custom **Egyptian Family Ledger** design system (`IBM Plex Sans Arabic` + `Readex Pro` tabular numerals + Unicode Bidi isolation), adaptive tablet `NavigationRail`, `1.3×` dynamic font resilience, and 3 CI-verified distribution flavors (`play`, `direct` with SHA-256 self-updater, and pure `foss` with zero Play Services).

---

## System Architecture

```mermaid
flowchart TB
    subgraph Android["Android Client (Kotlin 2.3 + Jetpack Compose + Material 3)"]
        UI["Adaptive Compose UI<br/>RTL/LTR • Light/Dark • 1.3× Font Scale • NavRail"]
        SMART["On-Device Intelligence<br/>SmartCategoryClassifier • Bank NotificationListener • Biometric/PIN"]
        REPO["MyFinanceRepository + SQLite v4 (WAL)<br/>Int64 Piaster Ledger • FIFO SyncOutbox"]
        SYNC["SyncEngine + OutboxCompactor<br/>rpc_sync_head • rpc_push_batch • Mutex AuthRefresh"]
        UI --> REPO
        UI --> SMART
        REPO <--> SYNC
    end

    subgraph Cloud["Supabase Backend (Zero-Trust Multi-Tenant)"]
        AUTH["Supabase Auth<br/>Google Credential Manager + Email OTP"]
        RPC["PostgreSQL 16 + RLS (20+ Tables)<br/>Atomic SECURITY DEFINER RPCs<br/>Advisory Locks + PT429 Anti-Flood Rate Limits"]
        RT["Supabase Realtime<br/>WebSocket Family Change Stream"]
        EDGE["Edge Function: market-rates<br/>15-Min Cached Gold, Silver, USD & SAR"]
    end

    subgraph Ecosystem["Web & Release Infrastructure"]
        WEB["Vercel Bilingual Web Portal<br/>myfinance-eg.vercel.app"]
        REL["GitHub Releases Feed<br/>Signed Direct APK + SHA-256 Manifest"]
    end

    SYNC <-->|"Ktor HTTPS (JWT + Batch Delta)"| RPC
    SYNC <-->|"Token Refresh"| AUTH
    RT -.->|"Realtime Trigger"| SYNC
    REPO -->|"Live Nisab & FX"| EDGE
    UI -->|"In-App Update Check"| REL
    AUTH -.->|"Email Confirm & Reset"| WEB
```

---

## Tech Stack & Engineering Metrics

| Dimension | Details |
| :--- | :--- |
| **Android & UI** | Kotlin `2.3.20`, Jetpack Compose (`BOM 2026.03.01`), Material 3, Coroutines, WorkManager, BiometricPrompt, Credential Manager, AppWidget |
| **Networking & Local DB** | Ktor `3.1.2` (OkHttp + WebSockets), `kotlinx.serialization`, SQLite v4 (WAL) + Outbox, Encrypted Session & PBKDF2 PIN Storage |
| **Backend & Cloud** | Supabase PostgreSQL 16 (RLS + PL/pgSQL atomic RPCs + `private.api_rate_limits`), Supabase Realtime, Deno Edge Functions |
| **Web Companion** | Responsive bilingual HTML/CSS/JS portal hosted on Vercel ([myfinance-eg.vercel.app](https://myfinance-eg.vercel.app)) |
| **Verification** | **32,000+ LOC** Kotlin • **7,000+ LOC** SQL • **456** passing unit tests across `play` / `direct` / `foss` • **4/4** Compose E2E suites |

---

## Download & In-App Updates

1. Download the latest signed **`Mo-Finance.apk`** from the [**Latest Release**](https://github.com/Mohamedredaaa/mo-finance-releases/releases/latest).
2. Install on Android 8.0+ (API 26–36) — try immediately in isolated **Local Demo Mode** or sign in with **Google / Email**.
3. Future updates are delivered directly **inside the app** with automatic **SHA-256 checksum verification** against `version-release.json`.

---

## ملخص المشروع بالعربية

<div dir="rtl">

**Mo-Finance** هو تطبيق أندرويد نيتف (**Kotlin + Jetpack Compose**) متكامل للإدارة المالية الشخصية والعائلية، صُمم ليكون عملياً للأسرة المصرية والعربية مع معايير أمان وهندسة إنتاجية عالية:

- **يعمل 100% أوفلاين بمزامنة ذكية:** قاعدة بيانات SQLite v4 محلية مع ضغط حتى 30 عملية في طلب واحد (`rpc_push_batch`)، معالجة تعارضات التعديل، ومزامنة لحظية عبر WebSockets.
- **خصوصية شخصية مطلقة + تعاون عائلي مرن:** حساباتك ومعاملاتك الشخصية محمية بـ **PostgreSQL RLS** ولا يراها أحد إلا بموافقتك في **"المشاركة مع العيلة"**، مع إنشاء حتى **3 عيلات** والانضمام حتى **10 عيلات** وحماية ضد السبام ومحاولات التخمين (`PT429`).
- **تصنيف تلقائي ذكي بدون إنترنت:** يتعرف على اللهجة المصرية والإنجليزية وتصنيفاتك المخصصة ويتعلم من سجلك السابق في أقل من 1 مللي ثانية.
- **وحدات متخصصة للعيلة:** حاسبة **الزكاة** بأسعار **الذهب عيار 24/21/18 والفضة والدولار والريال** لايف، إدارة **الأراضي الزراعية والإيجارات** بالفدان والقيراط والسهم، وسجل **نُقط الأفراح** المتبادل مع رفع إكسل وتصوير الدفتر.
- **التقاط إشعارات البنوك بدون إذن SMS + قفل بالبصمة:** يعمل محلياً بالكامل للبنك الأهلي وبنك مصر وCIB وإنستاباي وفودافون كاش.

</div>

---

<div align="center">

Built by **[Mohamed Reda](https://github.com/Mohamedredaaa)** • [Interactive Showcase](https://mohamedredaaa.github.io/mo-finance-releases/) • [Web Portal](https://myfinance-eg.vercel.app) • [Privacy Policy](https://myfinance-eg.vercel.app/privacy) • [Download Latest Release](https://github.com/Mohamedredaaa/mo-finance-releases/releases/latest)

</div>
