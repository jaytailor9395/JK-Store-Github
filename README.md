<div align="center">

<br />

<img src="https://raw.githubusercontent.com/jaytailor9395/JK-Store-Github/main/android-app/app/src/main/res/drawable/ic_launcher.xml" alt="JK Store Logo" width="88" height="88" />

# JK Store

### Verified Free Android App Marketplace (`com.jkstore.app`)

[![Platform](https://img.shields.io/badge/Platform-Android%207.0%2B%20%7C%20Web-047857?style=for-the-badge&logo=android&logoColor=white)](https://github.com/jaytailor9395/JK-Store-Github/releases)
[![Release](https://img.shields.io/github/v/release/jaytailor9395/JK-Store-Github?style=for-the-badge&color=059669&label=Latest%20APK)](https://github.com/jaytailor9395/JK-Store-Github/releases/latest)
[![Languages](https://img.shields.io/badge/Languages-English%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%82%E0%A4%A6%E0%A5%80%20%7C%20%E0%AA%97%E0%AB%81%E0%AA%9C%E0%AA%B0%E0%AA%BE%E0%AA%A4%E0%AB%80-0f172a?style=for-the-badge)](#multilingual--theme-experience)
[![Build](https://img.shields.io/github/actions/workflow/status/jaytailor9395/JK-Store-Github/build-jk-store-apk.yml?style=for-the-badge&label=APK%20Build)](https://github.com/jaytailor9395/JK-Store-Github/actions)
[![Security](https://img.shields.io/badge/Security-R8%20Signed%20%26%20AES--GCM-1e293b?style=for-the-badge&logo=shield&logoColor=34d399)](#security--anti-abuse-shield)

**Fast, clean, and 100% free Android app store built for real devices — featuring live OTA updates, native APK install/open/uninstall controls, real-time notifications, multi-device session security, and a dedicated Admin Mode.**

[Download Latest APK](https://github.com/jaytailor9395/JK-Store-Github/releases/latest) · [Report an Issue](https://github.com/jaytailor9395/JK-Store-Github/issues) · [Build Status](https://github.com/jaytailor9395/JK-Store-Github/actions)

</div>

---

## Core Storefront Experience

| Feature | Description |
| :--- | :--- |
| **Native Play Store Layout** | Edge-to-edge Android design with automatic notch, camera punch-hole, and gesture-bar insets, zero web pull-to-refresh clutter, and instant hardware back-key navigation. |
| **Real Device Package Sync** | Detects apps actually installed on your Android device via `PackageManager` — showing live **Install**, **Open**, **Update**, and **Uninstall** actions cleanly in a single row. |
| **Protected Member Catalog** | App details, screenshots, file sizes, ratings, and APK downloads remain blurred and protected until verified **Google Sign-In** or **Email & Password** authentication. |
| **Live Broadcast Marquee** | Smooth right-to-left real-time ticker displaying active store announcements and release alerts. |
| **Pro Offline Guard** | Real-time Android `ConnectivityManager` and browser network detection immediately shows a native-grade No Internet Connection screen when Wi-Fi or Mobile Data is turned off, with 1-tap retry and quick network settings. |
| **Games Hub** | Dedicated **Games** tab in the bottom navigation bar (*Coming Soon*). |
| **Verified Member Profile** | Displays account status, India region badge, live IST registration date & time, last sign-in timestamp, installed apps, active sessions, and language/theme preferences. |

---

## Multilingual & Theme Experience

- **3 Full Languages**: Instant switching across **English (`EN`)**, **हिंदी (`हिं`)**, and **ગુજરાતી (`ગુ`)**.
- **Normal Light & Dark Mode**: High-contrast native light and dark themes synced with Android status bar & navigation bar appearance.

---

## Dedicated Full-Screen Admin Mode

Authorized administrators unlock a completely isolated, full-screen **Admin Mode** with its own dark-obsidian command interface and dedicated bottom navigation:

- **Overview & Telemetry**: Live counts of published apps, total downloads, registered members, active alerts, and pending support tickets.
- **App Catalog & GitHub Storage**: Publish, edit, feature, or unpublish apps, host icons/screenshots/APKs directly on GitHub Releases, and sync repository docs in one click.
- **Live Push Notifications & Broadcasts**: Push instant store alerts, app updates, and broadcast announcements to connected users in real time.
- **Live Maintenance Switch & OTA Store Releases**: Toggle store-wide maintenance mode or publish mandatory/optional JK Store APK updates live with zero app restart.
- **Support Tickets & Admin-Approved Live Chat**: Manage user complaints with tracking codes (`JK-XXXX`) and approve or close real-time 1-on-1 live support chat sessions.
- **Security, Devices & Anti-Spam Center**: Inspect live device login logs, detect suspicious logins, review flood/spam/scam/bot alerts, force remote device logout, or ban abusive accounts everywhere.
- **1-Click Cloud Release APK Builder**: Compiles a minified, R8-obfuscated, permanently signed `app-release.apk` directly via GitHub Actions and publishes it to GitHub Releases.

---

## Security & Anti-Abuse Shield

- **Zero Hardcoded Secrets**: Token-based authentication with server-verified admin session checks and strict Firestore Security Rules.
- **Client-Side AES-GCM Vault**: Local session tokens and device identifiers are encrypted with Web Crypto (`AES-256-GCM`).
- **Signed Release APK Integrity**: Built with permanent PKCS12 signing (`com.jkstore.app`), R8 shrinking/obfuscation, cleartext traffic disabled (`usesCleartextTraffic="false"`), and runtime SHA-1 signature tamper checks.
- **Suspicious Login & Device Control**: Tracks every active device session and login/logout/direct-close event. Logging in from a new device automatically revokes other active sessions and alerts the user, with manual **Logout Specific Device** and **Logout Everywhere** controls.
- **Anti-Spam, Flood, Scam & Bot Protection**: Rate-limits rapid actions, blocks duplicate/scam/phishing payloads, detects automated bot environments, and logs real-time security alerts for admin action.
- **Mandatory Startup Permission Gate**: Guides users to grant Notifications, APK Installation, and Security Shield permissions before entering the store.

---

## Support Center & Admin-Approved Live Chat

1. Any signed-in member can raise a **Support Ticket / Complaint** and receive a unique tracking code (e.g. `JK-A9B2C4`).
2. Members can request **Admin Live Chat** on an active ticket.
3. Live messaging unlocks only after an **Administrator approves the chat request** — ensuring clean, spam-free, verified 1-on-1 assistance.

---

## Tech Stack & Architecture

```text
JK-Store-Github/
├── android-app/                     # Native Android Kotlin wrapper (Gradle 8.10 / SDK 35)
│   ├── app/src/main/java/com/jkstore/app/MainActivity.kt
│   ├── app/src/main/res/            # Adaptive vector icons, edge-to-edge themes & layouts
│   └── app/src/main/assets/         # Bundled production React + Vite store assets
├── .github/workflows/
│   └── build-jk-store-apk.yml       # Automated Release APK build & GitHub Releases publisher
└── README.md
```

| Layer | Technology |
| :--- | :--- |
| **Frontend UI** | React 19, TypeScript, Tailwind CSS v4, Lucide Icons |
| **Native Android Shell** | Kotlin, AndroidX WebKit (`WebViewAssetLoader`), Credential Manager Google Sign-In, `ConnectivityManager`, `PackageManager`, `DownloadManager` + `FileProvider` |
| **Backend & Cloud Auth** | Firebase Authentication (Google + Email), Cloud Firestore (Real-time snapshots & strict RBAC rules), Express API |
| **Binary Hosting & CI/CD** | GitHub Actions (`gradle assembleRelease`) + GitHub Releases |

---

## Download & Install (Android)

1. Open the **[Latest Release](https://github.com/jaytailor9395/JK-Store-Github/releases/latest)** page.
2. Download the signed **`JK-Store-v*.apk`** file.
3. Tap the downloaded APK and allow **Install unknown apps** when prompted.
4. Launch **JK Store**, allow the required permissions, and sign in with **Google** or **Email**.

---

<div align="center">
  <sub>Built with care in India · <strong>JK Store</strong></sub>
</div>
