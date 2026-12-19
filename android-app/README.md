# Label Studio for Android

The same Label Studio web app (`../index.html`), packaged as an Android app with [Capacitor](https://capacitorjs.com).
In the app, `bridge.js` gives the page the Bluetooth calls it already uses (`navigator.bluetooth`), built on the
native Bluetooth plugin, so the app always gets real signal strength, sorts labels closest first and connects
to a label it has seen without Chrome's device list.

Nothing here needs to be edited for a normal update: every push to `main` that changes `index.html` or this
folder builds a new APK on GitHub Actions (`.github/workflows/android.yml`) and attaches it to the latest release as
`LabelStudio.apk`. The app gets the web app's version number.

Build locally (needs Node 22, JDK 21 and the Android SDK):

```sh
cd android-app
npm ci
npm run www
npx cap add android
npx capacitor-assets generate --android --iconBackgroundColor "#2563eb" --iconBackgroundColorDark "#2563eb"
npm run version
npx cap sync android
cd android && ./gradlew assembleDebug
```

Icons: `res/` holds the app icons (the web app's icon with a Bluetooth badge), copied over the generated ones.

Signing: the workflow signs with the keystore in the repository secrets `ANDROID_KEYSTORE_B64`,
`ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`. Keep the same keystore, or phones
can't install updates over the old app.
