# Label Studio

Design and send pictures to easyTag Bluetooth e-ink shelf labels from Chrome on Android. Tested on the 5.8" black/white/red model (ET0580 / ETR0580-4FB); the other 11 easyTag sizes are supported from the protocol but untested. Everything runs in the browser. There's no server and no app to install.

## Use it

1. Open the GitHub Pages address of this repository in Chrome on Android. (Brave blocks Bluetooth unless you enable it in brave://flags.)
2. Turn on Bluetooth and Location.
3. Tap **Scan** near the label and select it.
4. Tap the design to open the editor, add text, images, shapes or drawings, tap **Done**, then **Send**.

For a live list of nearby labels with signal strength, open `chrome://flags/#enable-experimental-web-platform-features` in Chrome, set it to **Enabled** and relaunch Chrome. Without it, Scan opens Chrome's device picker.

## Publish with GitHub Pages

Settings → Pages → Deploy from a branch → `main`, folder `/ (root)` → Save. The site appears at `https://<user>.github.io/<repo>/` within a minute or two. Web Bluetooth only works over https, and Pages provides it.

## Projects

Organise labels by project, floor and room in **🏢 Projects**, then tap a label there to select it for sending. Projects can be shared like presets.

## Sharing presets

In **⭐ Presets**, tap **☑ Select…**, pick presets and tap **⤴ Share**. The other person taps **⤵ Import** and picks the file.

## Install as an app

In Chrome, tap **📲 Install** in the app's header, or ⋮ → **Add to home screen** → **Install**.

## Notes

- Labels can't send their screen back. The page remembers the last design sent to each label from this phone, and **Photo of a label** recovers a label's current design from a photo of it.
- Presets and last-sent designs are stored in the phone's browser storage.
- Only send to labels you own or are allowed to change.

## Credits

The easyTag Bluetooth protocol is ported from [eigger/hass-ble-esl](https://github.com/eigger/hass-ble-esl) (MIT License). See `THIRD_PARTY_NOTICES.md`.

## Android app

Label Studio is also an Android app with built-in Bluetooth (real signal strength, closest label first, no Chrome device list):
[download LabelStudio.apk](https://github.com/michaelw3/E-Ink-Panel-Designer/releases/latest/download/LabelStudio.apk).
It's built from the same `index.html` by GitHub Actions, only when started by hand (Actions → Android app → Run workflow), so the APK can be a few web versions behind; see [android-app/README.md](android-app/README.md).

## License

MIT License, Copyright (c) 2026 Michael Werner. See [LICENSE](LICENSE). Open-source parts used by the app are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and in the app under Menu → Open-source licenses.
