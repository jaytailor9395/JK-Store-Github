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

## Latest Release Snapshot (Auto-Synced)

<!-- AUTO-SYNC:LATEST-RELEASE:START -->
| Release Field | Live Value |
| :--- | :--- |
| **Latest JK Store Version** | `v1.2.0` (Build `120`) |
| **Exact Signed APK** | [`JK-Store-v1.2.0-b120.apk`](https://github.com/jaytailor9395/JK-Store-Github/releases/download/v1.2.0-b120/JK-Store-v1.2.0-b120.apk) |
| **APK Size** | `26.5 MB` |
| **Published (IST)** | 15 Dec 2026, 12:57 pm IST |
| **Release Headline** | JK Store v1.2.0 (Build 120) |
| **SHA-256 Checksum** | `75:A2:81:B1:6D:EB:47:27:6D:D9:59:E6:FD:93:77:6E:18:78:2E:49:33:E4:F8:01:5A:09:26:9E:80:A9:A8:24` |

**What's New in Latest Build:**

- Official JK Store Android APK v1.2.0 (Build 120)
- File: JK-Store-v1.2.0-b120.apk
- Permanent signing key for seamless in-place updates
<!-- AUTO-SYNC:LATEST-RELEASE:END -->

---

## Verified 10-Category App Catalog

Every JK Store category ships with a **100% real, free, open-source Android application** pointing directly to its official GitHub Releases `.apk` binary — zero demo entries, zero fake download counters, and automatically refreshed whenever apps are added or updated:

<!-- AUTO-SYNC:CATALOG:START -->
| # | Category | App Name | Version | Size | Package ID | Verified APK |
| :-: | :--- | :--- | :-: | :-: | :--- | :--- |
| 1 | **Browsers** | **DuckDuckGo Browser** | `v5.307.0` | `79.9 MB` | `com.duckduckgo.mobile.android` | [Download APK](https://github.com/duckduckgo/Android/releases/download/5.307.0/duckduckgo-5.307.0-play-release.apk) |
| 2 | **Developer** | **Termux** | `v0.118.3` | `33.5 MB` | `com.termux` | [Download APK](https://github.com/termux/termux-app/releases/download/v0.118.3/termux-app_v0.118.3%2Bgithub-debug_arm64-v8a.apk) |
| 3 | **Education** | **AnkiDroid Flashcards** | `v2.25.3` | `39.3 MB` | `com.ichi2.anki` | [Download APK](https://github.com/ankidroid/Anki-Android/releases/download/v2.25.3/AnkiDroid-2.25.3-arm64-v8a.apk) |
| 4 | **Games** | **Unciv** | `v5.0.6` | `26.4 MB` | `com.unciv.app` | [Download APK](https://github.com/yairm210/Unciv/releases/download/5.0.6/Unciv-signed.apk) |
| 5 | **Health** | **Loop Habit Tracker** | `v2.3.2` | `10.2 MB` | `org.isoron.uhabits` | [Download APK](https://github.com/iSoron/uhabits/releases/download/v2.3.2/loop-2.3.2-release.apk) |
| 6 | **Media** | **New Pie** | `v0.29.3` | `16.2 MB` | `org.schabi.newpipe` | [Download APK](https://github.com/TeamNewPipe/NewPipe/releases/download/v0.29.3/NewPipe_v0.29.3.apk) |
| 7 | **Photography** | **Fossify Gallery** | `v1.14.3` | `36.8 MB` | `org.fossify.gallery` | [Download APK](https://github.com/FossifyOrg/Gallery/releases/download/1.14.3/gallery-50-foss-release.apk) |
| 8 | **Productivity** | **Fossify Notes** | `v1.7.0` | `9.1 MB` | `org.fossify.notes` | [Download APK](https://github.com/FossifyOrg/Notes/releases/download/1.7.0/notes-13-foss-release.apk) |
| 9 | **Tools** | **LocalSend** | `v1.19.1` | `44.7 MB` | `org.localsend.localsend_app` | [Download APK](https://github.com/localsend/localsend/releases/download/v1.19.1/LocalSend-1.19.1-android-arm64v8.apk) |
| 10 | **Utilities** | **Breezy Weather** | `v6.2.2` | `20.7 MB` | `org.breezyweather` | [Download APK](https://github.com/breezy-weather/breezy-weather/releases/download/v6.2.2/breezy-weather-v6.2.2_standard.apk) |
<!-- AUTO-SYNC:CATALOG:END -->

---

## Recent Release Changelog (Auto-Updated)

<!-- AUTO-SYNC:CHANGELOG:START -->
| Date & Time (IST) | Type | Release / App | Version | Highlights |
| :--- | :-: | :--- | :-: | :--- |
| 15 Dec 2026, 12:57 pm IST | Store APK | **JK Store** | `v1.2.0 (b120)` | Official JK Store Android APK v1.2.0 (Build 120) · File: JK-Store-v1.2.0-b120.apk · Permanent signing key for… |

> Full chronological release & app update history is automatically maintained in [**`CHANGELOG.md`**](https://github.com/jaytailor9395/JK-Store-Github/blob/main/CHANGELOG.md).
<!-- AUTO-SYNC:CHANGELOG:END -->

---

## Core Storefront Features

- **Apps, Games & Smart Search**: Filter across all 10 categories, explore **Top Charts**, **Editor's Choice**, **App of the Day**, **Curated Collections**, **Wishlist**, voice search, recent searches, and 3D screenshot zoom lightbox.
- **Native Download Manager & Queue**: Real Android `DownloadManager` with live byte-level speed/ETA tracking, sequential download queue, Wi-Fi Only protection, strict upgrade-only downgrade prevention, and `FileProvider` in-place installation.
- **Ratings, Reviews & Member Gamification**: Real Firestore-backed 5-star reviews with star breakdown charts, helpful voting, official admin replies, daily check-in streaks, XP progression, and unlockable member badges.
- **Live Broadcast Marquee & Notification Center**: Smooth real-time ticker bar plus a persistent Notification Center with automatic update pinning and post-update auto-cleanup.
- **Support Center & Admin-Approved Live Chat**: Members open tracked support tickets (`JK-XXXX`) and request live 1-on-1 chat sessions that unlock once approved by an administrator.
- **Verified Member Profile**: Displays account status, India region badge, IST registration & last sign-in timestamps, installed apps, active sessions, APK cache manager, QR share cards, and device info.

---

## Banking-Grade 24/7 Background Push & 15 Signature Features

- **24/7 Banking-App Style Background Push Engine**: Uses Android `WorkManager`, Doze-safe `AlarmManager` 3-minute heartbeat, `BOOT_COMPLETED` reboot recovery, and 24/7 GitHub `push-feed.json` failover so heads-up notifications arrive even when JK Store is closed, swiped away, or the screen is locked — and automatically stop once the user installs the update.
- **15 Signature Power Features (100% Real Data)**:
  1. **Device Compatibility & Hardware Spec Auto-Fit** (live OS, RAM, Free Storage & CPU ABI check)
  2. **Smart APK Permission X-Ray & Privacy Grade** (`A+` to `B` scorecard)
  3. **1-Tap Installed APK Backup & Export** (`Downloads/JKStore-Backups/`)
  4. **Side-by-Side App Compare Mode** (size, rating, privacy grade, compatibility)
  5. **Real Monthly Download Data Usage & Low-Battery (<15%) / Wi-Fi Smart Guard**
  6. **Community "Request an App" & Upvote Board** (with Admin fulfillment queue)
  7. **Admin-Controlled Safe APK Rollback Vault**
  8. **Silent Background Update Checker & Auto-Suppression**
  9. **Mini-Changelog Size Delta & Verified Source Trust Stamp**
  10. **Personal Biometric / 4-Digit PIN Privacy Vault Lock**
  11. **Smart "Lite Alternatives" Finder** for heavy apps (>20 MB)
  12. **Verified Developer Profiles & Follow Alerts**
  13. **Native Android Home Screen App Shortcuts & Live Updates Widget**
  14. **Referral Invite (`JK-XXXXXX`) & Verified Ambassador Leaderboard**
  15. **Live Store Mirror Failover & SSRF-Hardened Health Monitor**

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
| **Enterprise Pro Suite (40 Admin + 40 User Tools)** | Staged Rollout (`10%→100%`), 1-Click Emergency Rollback, Live GitHub Upstream Release Watcher, Broken APK Link Watchdog, 12 Remote Feature Flags, A/B Experiments, Popup Campaigns, Indie Dev APK Submission Queue, Promo Codes, Weekly Polls, Live Telemetry/Funnel/NPS/Audit Log, GitHub Daily Backup Snapshots, `Ctrl+K` Command Palette, Local Web-Crypto SHA-256 APK Verifier, Multi-Device Install Queue, Starter Packs, Open-Source Alternative Finder, Theme Studio + AMOLED Black, Kids PIN Mode & JSON Preferences Backup. |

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
