// Adds the app's own Android code (java/) and permissions to the generated project.
// The APK from GitHub may install its own updates; Google Play doesn't allow that, so its build has neither the permission nor the code for it.
// Usage: node permissions.mjs apk | play
import fs from "node:fs";
import path from "node:path";
const apk = process.argv[2] === "apk", main = path.join(import.meta.dirname, "android/app/src/main"), pkg = path.join(main, "java/io/github/michaelw3/labelstudio");
function edit(f, line, before, on = apk) {
  let s = fs.readFileSync(f, "utf8").replace(line, "");
  if (on) s = s.replace(before, line + before);
  if (s.includes(line) !== on) throw new Error("couldn't change " + path.basename(f));
  fs.writeFileSync(f, s);
}
edit(path.join(main, "AndroidManifest.xml"), '    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n', "</manifest>");
edit(path.join(pkg, "MainActivity.java"), "        registerPlugin(InstallPermissionPlugin.class);\n", "        super.onCreate(savedInstanceState);\n");
// NFC labels: in both builds. "required false" keeps the app available for phones without NFC
edit(path.join(main, "AndroidManifest.xml"), '    <uses-permission android:name="android.permission.NFC" />\n    <uses-feature android:name="android.hardware.nfc" android:required="false" />\n', "</manifest>", true);
edit(path.join(pkg, "MainActivity.java"), "        registerPlugin(NfcLabelPlugin.class);\n", "        super.onCreate(savedInstanceState);\n", true);
fs.copyFileSync(path.join(import.meta.dirname, "java/NfcLabelPlugin.java"), path.join(pkg, "NfcLabelPlugin.java"));
const plugin = path.join(pkg, "InstallPermissionPlugin.java");
if (apk) fs.copyFileSync(path.join(import.meta.dirname, "java/InstallPermissionPlugin.java"), plugin); else fs.rmSync(plugin, { force: true });
console.log("self-update:", apk);
