<div align="center">

<br />

<img src="https://raw.githubusercontent.com/jaytailor9395/JK-Store-Github/main/android-app/app/src/main/res/drawable/ic_launcher.xml" alt="JK Store Emblem" width="96" height="96" />

# JK Store

### Verified Free Android App Marketplace · `com.jkstore.app`

[![Android](https://img.shields.io/badge/Android-7.0%2B%20Edge--to--Edge-047857?style=for-the-badge&logo=android&logoColor=white)](https://github.com/jaytailor9395/JK-Store-Github/releases/latest)
[![Latest APK](https://img.shields.io/github/v/release/jaytailor9395/JK-Store-Github?style=for-the-badge&color=059669&label=Latest%20Signed%20APK)](https://github.com/jaytailor9395/JK-Store-Github/releases/latest)
[![Cloud Build](https://img.shields.io/github/actions/workflow/status/jaytailor9395/JK-Store-Github/build-jk-store-apk.yml?style=for-the-badge&label=1--Click%20APK%20Build)](https://github.com/jaytailor9395/JK-Store-Github/actions)
[![Languages](https://img.shields.io/badge/Languages-EN%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%82%E0%A4%A6%E0%A5%80%20%7C%20%E0%AA%97%E0%AB%81%E0%AA%9C%E0%AA%B0%E0%AA%BE%E0%AA%A4%E0%AB%80-0f172a?style=for-the-badge)](#multilingual--theme-experience)
[![Security](https://img.shields.io/badge/Security-R8%20Signed%20%7C%20Rate--Limited%20%7C%20AES--GCM-1e293b?style=for-the-badge&logo=shield&logoColor=34d399)](#security--hardening-architecture)

**Fast, clean, 100% free Android app store engineered for real devices — with zero simulated data, verified official APK releases across all 10 categories, zero-mismatch 1-Click Cloud APK builds, smart OTA update notifications, interactive 3D maintenance & offline experiences, and a full-screen Admin Command Console.**

[Download Latest Signed APK](https://github.com/jaytailor9395/JK-Store-Github/releases/latest) · [Verified App Catalog](#verified-10-category-app-catalog) · [1-Click Build Pipeline](#1-click-cloud-apk-builder--ota-updater) · [Security Architecture](#security--hardening-architecture) · [Report an Issue](https://github.com/jaytailor9395/JK-Store-Github/issues)

</div>

---

## Highlights at a Glance

| Capability | What It Delivers on Real Devices |
| :--- | :--- |
| **Native Play Store Experience** | True edge-to-edge Android layout with automatic notch/punch-hole/gesture-bar insets, hardware back-button stack, tactile haptics, 3D holographic cards, and 3D pull-to-refresh. |
| **100% Real Device Package Sync** | Reads actual installed Android packages directly from `PackageManager` (`longVersionCode` & `versionName`) — showing live **Install**, **Open**, **Update**, and **Uninstall** actions with zero simulation. |
| **Smart OTA Update Lifecycle** | Real-time Firestore release listener notifies users when a newer `versionCode` is published (Android heads-up notification + bell badge + update modal), and **automatically clears all update alerts the instant the user updates**. |
| **Zero-Mismatch 1-Click Cloud Build** | Admin picks `APK Version` & `GitHub Build Code` → server pushes `android-app/`, verifies exact workflow run commit SHA, and publishes exact GitHub Release `vX.Y.Z-bCODE` with `JK-Store-vX.Y.Z-bCODE.apk` — zero copy-paste, zero stale APKs. |
| **3D Physics Maintenance & Offline Runner** | Interactive 3D orbital core with live pointer/touch physics during Maintenance Mode, plus a playable **3D Infinity Runner** (`ENTER / TAP TO PLAY`) built right into the Offline screen when Wi-Fi or Mobile Data is off. |
| **Verified Member Protection** | Full catalog details, screenshots, reviews, and direct APK downloads require verified **Google Sign-In** or **Email & Password** authentication with mandatory startup permission & device security checks. |
| **Enterprise Security & Rate Limiting** | Sliding-window Express rate limiters, persistent client flood/brute-force protection, strict JWT & SSRF validation, APK/image magic-byte checks, AES-256-GCM session vault, and multi-device session revocation. |

---

## Verified 10-Category App Catalog

Every JK Store category ships with a **100% real, free, open-source Android application** pointing directly to its official GitHub Releases `.apk` binary — zero demo entries, zero fake download counters, and ready for real-device testing:

| # | Category | App Name | Package ID | Official Source |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Productivity** | **Fossify Notes** | `org.fossify.notes` | [`FossifyOrg/Notes`](https://github.com/FossifyOrg/Notes/releases) |
| 2 | **Media** | **NewPipe** | `org.schabi.newpipe` | [`TeamNewPipe/NewPipe`](https://github.com/TeamNewPipe/NewPipe/releases) |
| 3 | **Photography** | **Fossify Gallery** | `org.fossify.gallery` | [`FossifyOrg/Gallery`](https://github.com/FossifyOrg/Gallery/releases) |
| 4 | **Tools** | **LocalSend** | `org.localsend.localsend_app` | [`localsend/localsend`](https://github.com/localsend/localsend/releases) |
| 5 | **Browsers** | **DuckDuckGo Browser** | `com.duckduckgo.mobile.android` | [`duckduckgo/Android`](https://github.com/duckduckgo/Android/releases) |
| 6 | **Health** | **Loop Habit Tracker** | `org.isoron.uhabits` | [`iSoron/uhabits`](https://github.com/iSoron/uhabits/releases) |
| 7 | **Developer** | **Termux** | `com.termux` | [`termux/termux-app`](https://github.com/termux/termux-app/releases) |
| 8 | **Education** | **AnkiDroid Flashcards** | `com.ichi2.anki` | [`ankidroid/Anki-Android`](https://github.com/ankidroid/Anki-Android/releases) |
| 9 | **Games** | **Unciv** | `com.unciv.app` | [`yairm210/Unciv`](https://github.com/yairm210/Unciv/releases) |
| 10 | **Utilities** | **Breezy Weather** | `org.breezyweather` | [`breezy-weather/breezy-weather`](https://github.com/breezy-weather/breezy-weather/releases) |

---

## Core Storefront Features

- **Apps, Games & Smart Search**: Filter across all 10 categories, explore **Top Charts**, **Editor's Choice**, **App of the Day**, **Curated Collections**, **Wishlist**, voice search, recent searches, and 3D screenshot zoom lightbox.
- **Native Download Manager & Queue**: Real Android `DownloadManager` with live byte-level speed/ETA tracking, sequential download queue, Wi-Fi Only protection, strict upgrade-only downgrade prevention, and `FileProvider` in-place installation.
- **Ratings, Reviews & Member Gamification**: Real Firestore-backed 5-star reviews with star breakdown charts, helpful voting, official admin replies, daily check-in streaks, XP progression, and unlockable member badges.
- **Live Broadcast Marquee & Notification Center**: Smooth real-time ticker bar plus a persistent Notification Center with automatic update pinning and post-update auto-cleanup.
- **Support Center & Admin-Approved Live Chat**: Members open tracked support tickets (`JK-XXXX`) and request live 1-on-1 chat sessions that unlock once approved by an administrator.
- **Verified Member Profile**: Displays account status, India region badge, IST registration & last sign-in timestamps, installed apps, active sessions, APK cache manager, QR share cards, and device info.

---

## Multilingual & Theme Experience

- **3 Full Languages**: Seamless live switching across **English (`EN`)**, **हिंदी (`हिं`)**, and **ગુજરાતી (`ગુ`)**.
- **Adaptive Light & Dark Mode**: High-contrast native Light and Dark themes synchronized with Android system status bar and navigation bar icons.

---

## 1-Click Cloud APK Builder & OTA Updater

JK Store features an end-to-end automated Android build & release pipeline built directly into the Admin Console:

```text
Admin Console (APK Version + GitHub Build Code)
       │
       ▼  1-Click "Build Real .APK Now"
Express Server (/api/admin/build-apk)
  ├─ Bundles production dist/ + Kotlin android-app/ + permanent signing keystore
  ├─ Commits build.gradle.kts with exact versionName & versionCode
  ├─ Cleans any legacy v1.0.0-apk release to prevent stale artifacts
  └─ Returns exact buildCommitSha for commit-locked status polling
       │
       ▼  GitHub Actions (Gradle assembleRelease + R8 minification)
Exact Release Sync (/api/admin/build-apk/status)
  ├─ Verifies workflow run head_sha === buildCommitSha
  ├─ Publishes GitHub Release tag  : vX.Y.Z-bCODE
  ├─ Publishes exact APK filename  : JK-Store-vX.Y.Z-bCODE.apk
  └─ Auto-loads exact URL, SHA-256, size & IST upload time into Push Updater
       │
       ▼  Push Store Release (Firestore)
Android Users Receive Live Update Alert ──► Install In-Place ──► Alerts Auto-Clear
```

---

## Dedicated Full-Screen Admin Console

Authorized administrators unlock an isolated, server-verified **Admin Mode** featuring:

| Module | Controls |
| :--- | :--- |
| **Overview & Real-Time Analytics** | Live published app counts, real Firestore install distributions, category share, verified review metrics, and active user totals — zero fabricated charts. |
| **Apps Catalog & GitHub Storage** | Create/edit/publish apps, push version updates with changelogs, 1-click fill empty categories with real verified APKs, host icons/APKs on GitHub, and sync `README.md`. |
| **1-Click APK Builder & Store Updater** | Build permanently signed Android APKs on GitHub Actions, verify SHA-1/SHA-256 signing fingerprints, and push optional or mandatory OTA updates. |
| **Live Maintenance & Push Broadcasts** | Switch Store-wide 3D Maintenance Mode on/off in real time (with custom themes, ETA & progress bar) and send instant announcements or targeted alerts. |
| **Collections & Emergency Kill-Switch** | Curate custom app bundles, pin App of the Day, pause downloads for any app immediately, or enforce mandatory app upgrades. |
| **Support & Security Center** | Approve/reply/close live support chats, inspect multi-device login activity, resolve spam/bot/scam alerts, force remote device logout, or disable abusive accounts. |

---

## Security & Hardening Architecture

- **Server-Side Rate Limiting**: Sliding-window Express rate limiters on every `/api/*` endpoint (`generalApiLimiter`, `githubWriteLimiter`, `cloudBuildLimiter`, `buildStatusLimiter`, `healthLimiter`) with standard `RateLimit-*` headers.
- **Persistent Client Flood & Auth Protection**: `sessionStorage`-persisted rate limiting on sign-in, password reset, reviews, downloads, reports, and support tickets to prevent brute-force & spam bursts.
- **Strict Input, JWT & SSRF Hardening**: Firebase RS256 ID token verification via Google X.509 certificates, strict HTTPS public-host SSRF allowlists (`github.com` / `objects.githubusercontent.com`), binary file-signature validation (APK ZIP / PNG / JPEG / WebP), and `isAdminEmail` allowlist verification.
- **Hardened Firestore Security Rules**: Default-deny posture with strict field-level validation blueprints, verified-email gates, anti-spam checks, and role-isolated admin & security collections.
- **Signed Android APK & Device Shield**: Permanent PKCS12 signing (`com.jkstore.app`) for seamless in-place updates, R8 code shrinking/obfuscation, cleartext HTTP disabled (`usesCleartextTraffic="false"`), AES-256-GCM local vault, and native VPN / Developer Mode / Root protection.

---

## Project Architecture & Tech Stack

```text
JK-Store-Github/
├── server.ts                         # Hardened Express API, rate limiters, GitHub Storage & Cloud Build bridge
├── server/
│   ├── apkKitGenerator.ts            # Native Android Kotlin/Gradle project & GitHub Actions workflow generator
│   └── jkstore-signing.p12           # Permanent release signing keystore (consistent SHA-1 / SHA-256)
├── src/
│   ├── App.tsx                       # Live Firestore subscriptions, OTA update lifecycle & navigation shell
│   ├── firebase.ts                   # Firebase Auth/Firestore init & JKStoreNative Android bridge
│   ├── data/realCatalogApps.ts       # 10 live-verified official open-source Android apps (1 per category)
│   ├── services/                     # storeApi, supportApi, securityEngine, cryptoVault, storeExtras
│   └── components/                   # Storefront, AppDetail, AdminPanel, MaintenanceView (3D), OfflineRunner3D
├── android-app/                      # Generated Native Android Kotlin project (Gradle 8.10 / SDK 35)
├── firestore.rules                   # Hardened RBAC & field-validation Firestore rules
└── README.md
```

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide Icons |
| **Native Android Wrapper** | Kotlin, AndroidX WebKit (`WebViewAssetLoader`), Credential Manager Google Sign-In, `PackageManager`, `DownloadManager`, `FileProvider`, `ConnectivityManager` |
| **Backend & Database** | Express (`server.ts`), Firebase Authentication (Google + Email), Cloud Firestore (Real-time snapshots) |
| **CI/CD & Binary Hosting** | GitHub Actions (`./gradlew assembleRelease`) + GitHub Releases |

---

## Download & Install (Android)

1. Open the **[Latest GitHub Release](https://github.com/jaytailor9395/JK-Store-Github/releases/latest)**.
2. Download the signed **`JK-Store-vX.Y.Z-bCODE.apk`** file.
3. Tap the downloaded APK and allow **Install unknown apps** when prompted by Android.
4. Open **JK Store**, grant Notifications & Install permissions, and sign in with **Google** or **Email** to browse and install verified free Android apps.

---

<div align="center">
  <sub>Made in India · <strong>JK Store</strong> (`com.jkstore.app`) · Verified Free Android Marketplace</sub>
</div>
