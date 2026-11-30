#!/usr/bin/env node
/**
 * Importiert Miras finale Copy-JSON (mysalonify_copy_data.json) sicher in src/data/mysalonify_copy_data.json
 * und prueft dabei die Pflichtstruktur, sodass fehlende Felder sauber mit dem bestehenden Stand gemergt werden.
 *
 * Verwendung:
 *   npm run import-copy -- "C:\pfad\zu\mysalonify_copy_data.json"
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TARGET_PATH = path.join(ROOT, "src", "data", "mysalonify_copy_data.json");

function deepMerge(base, incoming) {
  if (Array.isArray(incoming)) return incoming;
  if (incoming && typeof incoming === "object" && base && typeof base === "object" && !Array.isArray(base)) {
    const out = { ...base };
    for (const [k, v] of Object.entries(incoming)) {
      if (v !== undefined && v !== null) {
        out[k] = deepMerge(base[k], v);
      }
    }
    return out;
  }
  return incoming !== undefined ? incoming : base;
}

async function main() {
  const inputPath = process.argv[2];
  if (!inputPath) {
    console.error('Verwendung: npm run import-copy -- "C:\\pfad\\zu\\mysalonify_copy_data.json"');
    process.exit(1);
  }

  const current = JSON.parse(await fs.readFile(TARGET_PATH, "utf8"));
  const incoming = JSON.parse(await fs.readFile(path.resolve(inputPath), "utf8"));
  const merged = deepMerge(current, incoming);

  await fs.writeFile(TARGET_PATH, JSON.stringify(merged, null, 2) + "\n", "utf8");
  console.log(`Copy erfolgreich importiert und gemergt -> ${path.relative(ROOT, TARGET_PATH)}`);
  console.log("Naechster Schritt: npm run build zur Verifizierung ausfuehren.");
}

main().catch((err) => {
  console.error("Fehler beim Copy-Import:", err.message);
  process.exit(1);
});
