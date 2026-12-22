// The APK from GitHub may install its own updates; Google Play doesn't allow that, so its build must not ask for the permission.
// Usage: node permissions.mjs apk | play
import fs from "node:fs";
import path from "node:path";
const f = path.join(import.meta.dirname, "android/app/src/main/AndroidManifest.xml"), P = '    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n';
let s = fs.readFileSync(f, "utf8").replace(P, "");
if (process.argv[2] === "apk") s = s.replace("</manifest>", P + "</manifest>");
if (s.includes("REQUEST_INSTALL_PACKAGES") !== (process.argv[2] === "apk")) throw new Error("couldn't set the install permission");
fs.writeFileSync(f, s);
console.log("install permission:", process.argv[2] === "apk");
