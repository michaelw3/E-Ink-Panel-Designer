// Builds android-app/www from the web app: same index.html, plus the native Bluetooth bridge loaded first.
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(import.meta.dirname, ".."), www = path.resolve(import.meta.dirname, "www");
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www, { recursive: true });
for (const f of ["manifest.webmanifest", "CHANGELOG.md", "THIRD_PARTY_NOTICES.md"]) fs.copyFileSync(path.join(root, f), path.join(www, f));
for (const d of ["icons", "assets", "fonts", "libs"]) fs.cpSync(path.join(root, d), path.join(www, d), { recursive: true });
await build({ entryPoints: [path.join(import.meta.dirname, "bridge.js")], bundle: true, format: "iife", minify: true, target: "es2020", define: { __PLAY__: String(process.env.PLAY === "1") }, outfile: path.join(www, "native.js") });
let html = fs.readFileSync(path.join(root, "index.html"), "utf8");
if (!html.includes("<head>")) throw new Error("index.html has no <head>");
html = html.replace("<head>", '<head>\n<script src="native.js"></script>');
fs.writeFileSync(path.join(www, "index.html"), html);
const v = (html.match(/const VERSION = "([\d.]+)"/) || [])[1];
console.log("www ready, Label Studio", v);
