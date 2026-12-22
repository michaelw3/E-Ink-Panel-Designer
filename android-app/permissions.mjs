// The APK from GitHub may install its own updates; Google Play doesn't allow that, so its build has neither the permission nor the code for it.
// Usage: node permissions.mjs apk | play
import fs from "node:fs";
import path from "node:path";
const apk = process.argv[2] === "apk", main = path.join(import.meta.dirname, "android/app/src/main"), pkg = path.join(main, "java/io/github/michaelw3/labelstudio");
function edit(f, line, before) {
  let s = fs.readFileSync(f, "utf8").replace(line, "");
  if (apk) s = s.replace(before, line + before);
  if (s.includes(line) !== apk) throw new Error("couldn't change " + path.basename(f));
  fs.writeFileSync(f, s);
}
edit(path.join(main, "AndroidManifest.xml"), '    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n', "</manifest>");
edit(path.join(pkg, "MainActivity.java"), "        registerPlugin(InstallPermissionPlugin.class);\n", "        super.onCreate(savedInstanceState);\n");
const plugin = path.join(pkg, "InstallPermissionPlugin.java");
if (apk) fs.copyFileSync(path.join(import.meta.dirname, "java/InstallPermissionPlugin.java"), plugin); else fs.rmSync(plugin, { force: true });
console.log("self-update:", apk);
