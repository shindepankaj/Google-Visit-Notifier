# Google Visit Notifier

A lightweight Manifest V3 Chrome extension that triggers a desktop notification whenever you visit any Google domain.

## ✨ Features

- **Automatic Google Domain Detection**: Detects visits across `google.com`, subdomains (such as `mail.google.com` and `drive.google.com`), and regional Google domains (such as `google.co.in`).
- **Instant Desktop Alerts**: Displays a notification containing the page title (or hostname fallback) as soon as the page finishes loading.
- **Lightweight Background Service Worker**: Uses Chrome's Manifest V3 event-driven service worker with zero popup overhead.
- **Safe URL Handling**: Gracefully ignores internal browser pages (`chrome://`, `edge://`, etc.) without throwing errors.

## 🔒 Permissions

This extension uses minimal permissions required for core functionality:

| Permission | Purpose |
| :--- | :--- |
| `tabs` | Reads the active tab's URL and page title when a page finishes loading. |
| `notifications` | Displays desktop notifications when a Google domain is visited. |

*All URL checks run locally in your browser—no browsing data is stored or transmitted externally.*

## 📦 Installation

### Option 1: From GitHub Releases (Recommended)
1. Download the latest `.zip` archive from the repository's **Releases** page.
2. Extract the downloaded `.zip` file into a local folder.
3. Open Chrome and navigate to `chrome://extensions/`.
4. Enable **Developer mode** in the top-right corner.
5. Click **Load unpacked** and select the extracted folder.

### Option 2: From Source
1. Clone this repository to your local machine.
2. Open `chrome://extensions/`, enable **Developer mode**, and click **Load unpacked** to select the project folder.

## 📁 Project Structure

```text
Google-Visit-Notifier/
├── manifest.json     # Extension configuration (Manifest V3)
├── background.js     # Service worker listening for Google domain visits
├── icon16.png        # Toolbar & favicon icon (16x16)
├── icon48.png        # Extensions management icon (48x48)
├── icon128.png       # Chrome Web Store & notification icon (128x128)
└── README.md         # Project documentation
```

## 🔄 Changelog

See the repository's **Releases** page for version history and release notes.
