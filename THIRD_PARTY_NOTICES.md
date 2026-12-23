# Third-party notices

The easyTag and WOLINK protocol code in `index.html` (frame format, keys, CRC, compression, image encoding) is ported from
https://github.com/eigger/hass-ble-esl

MIT License

Copyright (c) 2025 eigger

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

HEIC photos are converted with heic2any (https://github.com/alexcorvi/heic2any, MIT License), which contains libheif and libde265 (Struktur AG, GNU LGPL 3.0). Full licence texts: [libs/LICENSES.txt](libs/LICENSES.txt).

---

QR codes are read with jsQR (https://github.com/cozmo/jsQR, Apache License 2.0) and drawn with qrcode-generator (https://github.com/kazuhikoarase/qrcode-generator, MIT License). Both are included unchanged in the `libs` folder.


---

The fonts in the `fonts` folder (43 families, for text and for the app itself) are under the SIL Open Font License 1.1, except Permanent Marker, which is under the Apache License 2.0. Copyright lines and full licence texts: [fonts/LICENSES.txt](fonts/LICENSES.txt). The files come from the Fontsource packages and are included unchanged.

## Android app only

The Android app is built with:

- Capacitor (https://github.com/ionic-team/capacitor), MIT License, Copyright (c) 2017-present Drifty Co.
- @capacitor/filesystem, @capacitor/share and @capacitor/file-transfer (https://github.com/ionic-team/capacitor-plugins), MIT License, Copyright (c) 2020-present Ionic
- @capawesome-team/capacitor-file-opener (https://github.com/capawesome-team/capacitor-plugins), MIT License, Copyright (c) 2022 Robin Genz
- @capacitor-community/bluetooth-le (https://github.com/capacitor-community/bluetooth-le), MIT License, Copyright (c) 2020 Patrick Wespi
- AndroidX libraries (https://developer.android.com/jetpack/androidx), Apache License 2.0 (https://www.apache.org/licenses/LICENSE-2.0)

The same list is shown in the app under Menu → Open-source licenses.

## Android robot

The small Android head in the Android app's icon is reproduced or modified from work created and shared by Google and used according to terms described in the Creative Commons 3.0 Attribution License (https://creativecommons.org/licenses/by/3.0/).

## EZ Sign NFC labels

The EZ Sign commands and picture layout (`index.html`, `android-app/java/NfcLabelPlugin.java`) are ported from
https://github.com/nThanksForAllTheFish/ezsign-nfc

```
MIT License

Copyright (c) 2026 Kevin Gomez

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

with protocol notes from https://github.com/JUN-KOBAYASHI/ezsign-nfc-tools

```
MIT License

Copyright (c) 2026 KOBAYASHI Jun

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## OpenMoji

`libs/emoji.json` is made from OpenMoji 17.0.0, https://openmoji.org

All emojis designed by OpenMoji – the open-source emoji and icon project. License: CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/

Changes: colors reduced to black, white, red and yellow; some white details drawn in black; the restroom signs were redrawn. The changed file is under CC BY-SA 4.0 as well, not under the MIT License of this project.
