// Build the client-side search index from the documents the site builder emits.
//
//   node build-index.mjs <documents.json> <out-index.json>
//
// One MiniSearch index over every post and every page in the corpus. The
// browser loads it on demand, when someone actually searches.
//
// The serialised index is bigger than the 25 MiB a host such as Cloudflare
// will serve as one file, so it is written in parts next to <out-index.json>,
// and <out-index.json> itself is a small manifest naming them. The parts are
// plain slices of the JSON text: the browser fetches them all, joins them and
// loads the result. Their names carry a hash of the whole, so a cached part
// from an older build is never mixed with a newer one.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import MiniSearch from "minisearch";

const [, , docsPath, outPath] = process.argv;
if (!docsPath || !outPath) {
  console.error("usage: node build-index.mjs <documents.json> <out-index.json>");
  process.exit(1);
}

const docs = JSON.parse(fs.readFileSync(docsPath, "utf8"));
console.log("documents: %d", docs.length);

const excerpt = (text, n = 260) => {
  const t = (text || "").replace(/\s+/g, " ").trim();
  return t.length > n ? t.slice(0, n) + "…" : t;
};

const index = new MiniSearch({
  fields: ["text", "title", "author"],
  storeFields: ["path", "pid", "title", "kind", "site", "author", "ts", "excerpt"],
  searchOptions: { boost: { title: 3, author: 2 }, prefix: true, fuzzy: 0.2 }
});

index.addAll(
  docs.map((d) => ({
    id: d.id,
    text: d.text,
    title: d.title,
    author: d.author,
    path: d.path,
    pid: d.pid || null,
    kind: d.kind,
    site: d.site,
    ts: d.ts,
    excerpt: excerpt(d.text)
  }))
);

const json = JSON.stringify(index.toJSON());
console.log(`index bytes: ${(Buffer.byteLength(json) / 1e6).toFixed(1)} MB`);

const MAX_PART_BYTES = 20 * 1024 * 1024;   // well under the 25 MiB file limit
const hash = crypto.createHash("sha256").update(json).digest("hex").slice(0, 12);
const outDir = path.dirname(outPath);
const stem = path.basename(outPath, ".json");

// Drop the parts of any earlier build, so a rebuild in place leaves no strays.
for (const f of fs.readdirSync(outDir)) {
  if (f.startsWith(stem + ".") && f.endsWith(".txt")) fs.unlinkSync(path.join(outDir, f));
}

// Slice by characters, then check the bytes: the index is mostly ASCII, and
// any slice that came out too big once encoded is cut down until it fits.
const parts = [];
for (let at = 0; at < json.length; ) {
  let end = Math.min(json.length, at + MAX_PART_BYTES);
  while (Buffer.byteLength(json.slice(at, end)) > MAX_PART_BYTES) {
    end = at + Math.floor((end - at) * 0.9);
  }
  // Never split a UTF-16 surrogate pair across two parts.
  const c = json.charCodeAt(end - 1);
  if (end < json.length && c >= 0xd800 && c <= 0xdbff) end -= 1;
  const name = `${stem}.${hash}.${parts.length}.txt`;
  fs.writeFileSync(path.join(outDir, name), json.slice(at, end));
  parts.push(name);
  at = end;
}

fs.writeFileSync(outPath, JSON.stringify({ parts }));
console.log(`index parts: ${parts.length} (${parts.join(", ")})`);
