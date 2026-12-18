// Gives the Android app the same version as the web app (versionName 0.20.0 -> versionCode 2000).
import fs from "node:fs";
import path from "node:path";
const dir = import.meta.dirname;
const v = fs.readFileSync(path.join(dir, "..", "index.html"), "utf8").match(/const VERSION = "(\d+)\.(\d+)\.(\d+)"/);
if (!v) throw new Error("VERSION not found in index.html");
const name = `${v[1]}.${v[2]}.${v[3]}`, code = +v[1] * 100000 + +v[2] * 100 + +v[3];
const g = path.join(dir, "android", "app", "build.gradle");
let s = fs.readFileSync(g, "utf8");
s = s.replace(/versionCode \d+/, `versionCode ${code}`).replace(/versionName "[^"]*"/, `versionName "${name}"`);
fs.writeFileSync(g, s);
fs.appendFileSync(process.env.GITHUB_ENV || "/dev/null", `APP_VERSION=${name}\n`);
console.log("version", name, code);
