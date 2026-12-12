// Verifies that every /images/... reference in src/ exists in public/ (and, if dist/ exists, in the build output).
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
const refs = new Set();
for (const f of walk("src").filter((f) => /\.(tsx?|css)$/.test(f))) {
  for (const m of readFileSync(f, "utf8").matchAll(/["'(`](\/images\/[\w./-]+)/g)) refs.add(m[1]);
}
const manifest = JSON.parse(readFileSync("scripts/lovable-assets.json", "utf8"));
const expected = new Map(manifest.map((a) => ["/images/" + a.file, a.size]));
let bad = 0;
for (const r of [...refs].sort()) {
  const p = join("public", r);
  const dist = existsSync("dist") ? [join("dist/client", r), join("dist", r), join(".output/public", r)].find(existsSync) : null;
  if (!existsSync(p)) { bad++; console.error("MISSING", r); continue; }
  const size = statSync(p).size;
  if (expected.has(r) && expected.get(r) !== size) { bad++; console.error("SIZE MISMATCH", r, size, "expected", expected.get(r)); continue; }
  console.log("ok", r, size + "B", existsSync("dist") || existsSync(".output") ? (dist ? "(in build output)" : "(NOT in build output)") : "");
}
console.log(`${refs.size} references checked, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
