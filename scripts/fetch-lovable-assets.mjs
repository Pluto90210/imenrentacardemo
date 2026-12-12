// Downloads the original images that Lovable stored in its asset store into public/images/.
// Usage:  node scripts/fetch-lovable-assets.mjs https://<your-lovable-published-or-preview-domain>
// Each download is verified against the byte size recorded in scripts/lovable-assets.json.
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { dirname } from "node:path";

const base = (process.argv[2] || "").replace(/\/+$/, "");
if (!/^https?:\/\//.test(base)) {
  console.error("Usage: node scripts/fetch-lovable-assets.mjs https://your-project.lovable.app");
  process.exit(2);
}
const manifest = JSON.parse(readFileSync(new URL("./lovable-assets.json", import.meta.url), "utf8"));
let bad = 0;
for (const a of manifest) {
  if (existsSync(a.target) && statSync(a.target).size === a.size) { console.log("ok (already present)", a.target); continue; }
  const url = base + a.lovable_path;
  try {
    const res = await fetch(url);
    const buf = Buffer.from(await res.arrayBuffer());
    if (!res.ok) throw new Error("HTTP " + res.status);
    if (!(res.headers.get("content-type") || "").startsWith("image/")) throw new Error("not an image: " + res.headers.get("content-type"));
    if (buf.length !== a.size) throw new Error(`size mismatch: got ${buf.length}, expected ${a.size}`);
    mkdirSync(dirname(a.target), { recursive: true });
    writeFileSync(a.target, buf);
    console.log("saved", a.target, buf.length + " bytes");
  } catch (e) { bad++; console.error("FAILED", a.file, "-", e.message); }
}
process.exit(bad ? 1 : 0);
