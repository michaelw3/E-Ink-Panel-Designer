<p align="center">
  <img src="icons/icon-192.png" width="88" alt="Label Studio web app icon">
  &nbsp;&nbsp;
  <img src="android-app/res/mipmap-xxxhdpi/ic_launcher.png" width="88" alt="Label Studio Android app icon">
</p>

<h1 align="center">Label Studio</h1>

<p align="center">
  Design pictures and send them to easyTag and WOLINK Bluetooth e-ink shelf labels, straight from your phone.<br>
  Web app and Android app · works offline · English and Hebrew · MIT licensed
</p>

<p align="center">
  <a href="https://michaelw3.github.io/E-Ink-Panel-Designer/"><b>Open the web app</b></a> ·
  <a href="https://github.com/michaelw3/E-Ink-Panel-Designer/releases/latest/download/LabelStudio.apk"><b>Download the Android app</b></a>
</p>

<p align="center">
  <img src="docs/main.webp" width="230" alt="Main screen with the label preview">
  <img src="docs/editor.webp" width="230" alt="Editor with the shapes library">
  <img src="docs/menu.webp" width="230" alt="Side menu">
</p>

## What it does

- **Find labels nearby**, closest first with signal strength, and see which one you're connected to.
- **Labels from a list**: templates with fields like `{room}`, `{name}` or `{qr}` plus an Excel, CSV or pasted list make many labels at once, or a whole project with floors and rooms. **Send all** updates them one after another.
- **Design in a full editor:** text in 41 fonts (26 with Hebrew) with a search picker, your own imported fonts, shapes (symbols, holidays, work, sport, emoji, your own), photos with crop, keystone and cleanup tools, free drawing, and QR codes for websites, contacts or both.
- **Select by tap, box or lasso,** move, resize, recolor, rotate and flip, with undo and redo.
- **Projects** with floors and rooms (a wizard creates many at once), so you always know which label is where.
- **Presets** for all projects, one project or one floor; move, copy, share and import them.
- **Send** with a confirmation first, and a progress bar while the label updates.
- **Works offline** once loaded. Everything stays on your device: no account, no server, no tracking.
- **Hebrew** interface with right-to-left layout.

Tested on the 5.8" black/white/red label (ET0580 / ETR0580-4FB). The other easyTag sizes and the four-color WOLINK labels (black/white/red/yellow) are supported by the protocol but untested, and so are the battery-free Santek EZ Sign NFC labels in the Android app; see **Supported labels** in the app.

## Get it

| | Web app | Android app |
| --- | --- | --- |
| Icon | <img src="icons/icon-192.png" width="40"> | <img src="android-app/res/mipmap-xxxhdpi/ic_launcher.png" width="40"> (small Android head) |
| How | [Open it in Chrome](https://michaelw3.github.io/E-Ink-Panel-Designer/) on Android, then Menu → **Install as app** | [Download LabelStudio.apk](https://github.com/michaelw3/E-Ink-Panel-Designer/releases/latest/download/LabelStudio.apk), open it, allow installing |
| Bluetooth | Web Bluetooth in Chrome (Brave needs it switched on in `brave://flags`) | Built in, with real signal strength |
| Updates | Automatic | Menu → **Check for updates**: downloads and installs over the old version, your data stays |

For a live list of nearby labels in the web app, open `chrome://flags/#enable-experimental-web-platform-features`, set it to **Enabled** and relaunch Chrome. Without it, Scan opens Chrome's device picker.

## Use it

1. Turn on Bluetooth (and Location on older Android versions).
2. Menu → **Find labels**, then tap **Scan** and pick the label.
3. Tap **Edit**, add text, shapes, a photo or a QR code, and tap **Done**.
4. Tap **Send to label** and confirm.

The full guide is in the app under Menu → **Help**, with a tab for each topic.

## Good to know

- Labels can't send their screen back. The app remembers the last design sent to each label from this device, and you can copy a design from a photo of the label.
- Your designs, presets, projects and shapes live in the app's storage on this device. Use Settings → **Back up everything** to keep a copy.
- Only send to labels you own or are allowed to change.
- Privacy policy: [privacy.html](https://michaelw3.github.io/E-Ink-Panel-Designer/privacy.html)

## For developers

- The web app is a single file, `index.html`, served by GitHub Pages from the `main` branch.
- The Android app wraps the same `index.html` with Capacitor and a native Bluetooth bridge; see [android-app/README.md](android-app/README.md).
- The APK is built by GitHub Actions **only when started by hand** (Actions → Android app → Run workflow), to save Actions minutes. With the signing secrets set, it makes a signed `LabelStudio.apk` and `LabelStudio.aab` for Google Play.
- Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## Credits and license

MIT License, Copyright (c) 2026 Michael Werner. See [LICENSE](LICENSE).

The EZ Sign NFC support (Android app) is based on [ezsign-nfc](https://github.com/nThanksForAllTheFish/ezsign-nfc) (MIT). The easyTag and WOLINK Bluetooth protocols are ported from [eigger/hass-ble-esl](https://github.com/eigger/hass-ble-esl) (MIT). All open-source parts are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and in the app under Menu → **Open-source licenses**.
