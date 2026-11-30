#!/usr/bin/env node
/**
 * MySalonify — Lizenzsicheres Medien-Pull-Skript fuer alle 46 Bildslots (Pexels & Pixabay)
 *
 * Liest PIXABAY_API_KEY und/oder PEXELS_API_KEY aus:
 *   1. Umgebungsvariablen (PIXABAY_API_KEY, PEXELS_API_KEY)
 *   2. Optionalen Key-Dateien (PIXABAY_API_KEY_FILE, PEXELS_API_KEY_FILE oder --key-file=...)
 *   3. Lokaler .env.local oder .env (beide in .gitignore, niemals committen!)
 *
 * Verwendung:
 *   npm run fetch-media
 *   node scripts/fetch-media.mjs --provider=pexels
 *   node scripts/fetch-media.mjs --provider=pixabay --force
 *   node scripts/fetch-media.mjs --dry-run
 *   node scripts/fetch-media.mjs --only=d1-hero
 *   node scripts/fetch-media.mjs --group=scissor
 *   node scripts/fetch-media.mjs --key-file=C:\pfad\zu\keys.env
 *
 * Ausgabe:
 *   - Lokale Bilder unter public/images/<slotId>.jpg
 *   - Aktualisiert src/data/media-manifest.json
 *   - Schreibt MEDIA_CREDITS.json (Root + public/MEDIA_CREDITS.json) als Lizenznachweis
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "media-manifest.json");
const IMAGES_DIR = path.join(ROOT, "public", "images");
const CREDITS_ROOT_PATH = path.join(ROOT, "MEDIA_CREDITS.json");
const CREDITS_PUBLIC_PATH = path.join(ROOT, "public", "MEDIA_CREDITS.json");

function parseArgs(argv) {
  const args = {
    provider: "auto",
    force: false,
    dryRun: false,
    only: null,
    group: null,
    keyFile: null,
  };
  for (const arg of argv) {
    if (arg === "--force") args.force = true;
    else if (arg === "--dry-run") args.dryRun = true;
    else if (arg.startsWith("--provider=")) args.provider = arg.split("=")[1].toLowerCase();
    else if (arg.startsWith("--only=")) args.only = arg.split("=")[1].trim();
    else if (arg.startsWith("--group=")) args.group = arg.split("=")[1].trim();
    else if (arg.startsWith("--key-file=")) args.keyFile = arg.slice("--key-file=".length).trim();
  }
  return args;
}

function parseEnvContent(text) {
  const out = {};
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (key && val) out[key] = val;
  }
  return out;
}

async function readFileIfExists(filePath) {
  try {
    return await fs.readFile(filePath, "utf8");
  } catch {
    return null;
  }
}

async function loadKeys(args) {
  const fileVars = {};
  const candidates = [
    path.join(ROOT, ".env"),
    path.join(ROOT, ".env.local"),
    args.keyFile ? path.resolve(args.keyFile) : null,
  ].filter(Boolean);

  for (const candidate of candidates) {
    const content = await readFileIfExists(candidate);
    if (content) Object.assign(fileVars, parseEnvContent(content));
  }

  let pixabayKey = process.env.PIXABAY_API_KEY?.trim() || fileVars.PIXABAY_API_KEY || "";
  let pexelsKey = process.env.PEXELS_API_KEY?.trim() || fileVars.PEXELS_API_KEY || "";

  if (!pixabayKey && process.env.PIXABAY_API_KEY_FILE) {
    const raw = await readFileIfExists(process.env.PIXABAY_API_KEY_FILE);
    if (raw) pixabayKey = raw.trim();
  }
  if (!pexelsKey && process.env.PEXELS_API_KEY_FILE) {
    const raw = await readFileIfExists(process.env.PEXELS_API_KEY_FILE);
    if (raw) pexelsKey = raw.trim();
  }

  return { pixabayKey, pexelsKey };
}

function pexelsOrientation(orientation) {
  if (orientation === "portrait") return "portrait";
  if (orientation === "square") return "square";
  return "landscape";
}

function pixabayOrientation(orientation) {
  if (orientation === "portrait") return "vertical";
  if (orientation === "square") return "all";
  return "horizontal";
}

async function searchPexels(query, orientation, apiKey, usedIds) {
  const url = new URL("https://api.pexels.com/v1/search");
  url.searchParams.set("query", query);
  url.searchParams.set("per_page", "15");
  url.searchParams.set("orientation", pexelsOrientation(orientation));

  const res = await fetch(url, {
    headers: { Authorization: apiKey },
  });
  if (!res.ok) {
    throw new Error(`Pexels API HTTP ${res.status}`);
  }
  const data = await res.json();
  const photos = Array.isArray(data.photos) ? data.photos : [];
  const pick = photos.find((p) => !usedIds.has(`pexels:${p.id}`)) || null;
  if (!pick) return null;

  const downloadUrl = pick.src?.large2x || pick.src?.large || pick.src?.original;
  return {
    provider: "pexels",
    externalId: `pexels:${pick.id}`,
    queryUsed: query,
    downloadUrl,
    sourcePageUrl: pick.url,
    photographer: pick.photographer || "Pexels Contributor",
    photographerUrl: pick.photographer_url || "https://www.pexels.com",
    license: "Pexels License (free commercial use, no attribution required, documented for audit)",
    width: pick.width || null,
    height: pick.height || null,
  };
}

async function searchPixabay(query, orientation, apiKey, usedIds) {
  const url = new URL("https://pixabay.com/api/");
  url.searchParams.set("key", apiKey);
  url.searchParams.set("q", query);
  url.searchParams.set("image_type", "photo");
  url.searchParams.set("safesearch", "true");
  url.searchParams.set("per_page", "15");
  url.searchParams.set("orientation", pixabayOrientation(orientation));

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Pixabay API HTTP ${res.status}`);
  }
  const data = await res.json();
  const hits = Array.isArray(data.hits) ? data.hits : [];
  const pick = hits.find((h) => !usedIds.has(`pixabay:${h.id}`)) || null;
  if (!pick) return null;

  const downloadUrl = pick.largeImageURL || pick.webformatURL;
  return {
    provider: "pixabay",
    externalId: `pixabay:${pick.id}`,
    queryUsed: query,
    downloadUrl,
    sourcePageUrl: pick.pageURL,
    photographer: pick.user || "Pixabay Contributor",
    photographerUrl: pick.user_id
      ? `https://pixabay.com/users/${pick.user}-${pick.user_id}/`
      : "https://pixabay.com",
    license:
      "Pixabay Content License (free commercial use, no standalone resale, documented for audit)",
    width: pick.imageWidth || null,
    height: pick.imageHeight || null,
  };
}

async function downloadImage(downloadUrl, targetPath) {
  const res = await fetch(downloadUrl);
  if (!res.ok) {
    throw new Error(`Bild-Download fehlgeschlagen: HTTP ${res.status}`);
  }
  const contentType = res.headers.get("content-type") || "";
  if (!contentType.startsWith("image/")) {
    throw new Error(`Unerwarteter Content-Type: ${contentType}`);
  }
  const arrayBuf = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuf);
  await fs.writeFile(targetPath, buffer);
  return { bytes: buffer.length, contentType };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const { pixabayKey, pexelsKey } = await loadKeys(args);

  const manifestRaw = await fs.readFile(MANIFEST_PATH, "utf8");
  const manifest = JSON.parse(manifestRaw);
  const slotEntries = Object.values(manifest.slots).filter((slot) => {
    if (args.only && slot.id !== args.only) return false;
    if (args.group && slot.group !== args.group) return false;
    return true;
  });

  if (slotEntries.length === 0) {
    console.error(`Kein Bild-Slot gefunden (only=${args.only || "-"}, group=${args.group || "-"}).`);
    process.exit(1);
  }

  console.log(
    `MySalonify Media-Pull — ${slotEntries.length} Bild-Slots, Modus: ${args.provider}${args.dryRun ? " (DRY RUN)" : ""}`
  );
  console.log(`Verfuegbare Keys: Pexels=${pexelsKey ? "JA" : "NEIN"}, Pixabay=${pixabayKey ? "JA" : "NEIN"}`);

  if (!args.dryRun && !pexelsKey && !pixabayKey) {
    console.error(
      "\nKein API-Key gefunden. Setze PIXABAY_API_KEY und/oder PEXELS_API_KEY in .env.local oder als ENV-Variable:\n" +
        "  $env:PEXELS_API_KEY='...'; $env:PIXABAY_API_KEY='...'; npm run fetch-media\n" +
        "Hinweis: Die Website baut und funktioniert bereits jetzt fehlerfrei mit den eingebauten SVG-Platzhaltern."
    );
    process.exit(1);
  }

  await fs.mkdir(IMAGES_DIR, { recursive: true });

  let existingCredits = { generatedAt: null, items: {} };
  const existingCreditsRaw = await readFileIfExists(CREDITS_ROOT_PATH);
  if (existingCreditsRaw) {
    try {
      existingCredits = JSON.parse(existingCreditsRaw);
      if (!existingCredits.items) existingCredits.items = {};
    } catch {
      existingCredits = { generatedAt: null, items: {} };
    }
  }

  const usedIds = new Set(
    Object.values(existingCredits.items)
      .map((item) => item?.externalId)
      .filter(Boolean)
  );

  let fetchedCount = 0;
  let skippedCount = 0;
  let failedCount = 0;

  for (let i = 0; i < slotEntries.length; i++) {
    const slot = slotEntries[i];
    const fileName = `${slot.id}.jpg`;
    const diskPath = path.join(IMAGES_DIR, fileName);
    const publicPath = `/images/${fileName}`;

    if (!args.force && slot.src === publicPath) {
      try {
        await fs.access(diskPath);
        skippedCount++;
        console.log(`  [SKIP] ${slot.id} (bereits vorhanden: ${publicPath})`);
        continue;
      } catch {
        // Datei fehlt lokal, neu laden
      }
    }

    const queries = Array.from(
      new Set([slot.query, slot.fallbackQuery, slot.pexelsQuery, slot.pixabayQuery].filter(Boolean))
    );

    if (args.dryRun) {
      console.log(
        `  [DRY]  ${slot.id.padEnd(20)} (${slot.orientation.padEnd(9)}) -> "${queries[0]}" | fallback: "${queries[1] || "-"}"`
      );
      continue;
    }

    const order =
      args.provider === "pexels"
        ? ["pexels"]
        : args.provider === "pixabay"
          ? ["pixabay"]
          : pexelsKey && pixabayKey
            ? i % 2 === 0
              ? ["pexels", "pixabay"]
              : ["pixabay", "pexels"]
            : pexelsKey
              ? ["pexels"]
              : ["pixabay"];

    let result = null;
    let lastErr = null;

    outer: for (const q of queries) {
      for (const prov of order) {
        try {
          if (prov === "pexels" && pexelsKey) {
            result = await searchPexels(q, slot.orientation, pexelsKey, usedIds);
          } else if (prov === "pixabay" && pixabayKey) {
            result = await searchPixabay(q, slot.orientation, pixabayKey, usedIds);
          }
          if (result) break outer;
        } catch (err) {
          lastErr = err;
        }
      }
    }

    if (!result || !result.downloadUrl) {
      failedCount++;
      console.warn(`  [WARN] ${slot.id}: Kein Treffer (${lastErr?.message || "keine Ergebnisse"})`);
      continue;
    }

    try {
      const dl = await downloadImage(result.downloadUrl, diskPath);
      usedIds.add(result.externalId);
      manifest.slots[slot.id].src = publicPath;
      existingCredits.items[slot.id] = {
        slotId: slot.id,
        group: slot.group,
        section: slot.section,
        localPath: publicPath,
        provider: result.provider,
        externalId: result.externalId,
        queryUsed: result.queryUsed,
        photographer: result.photographer,
        photographerUrl: result.photographerUrl,
        sourcePageUrl: result.sourcePageUrl,
        license: result.license,
        width: result.width,
        height: result.height,
        bytes: dl.bytes,
        fetchedAt: new Date().toISOString(),
      };
      fetchedCount++;
      console.log(
        `  [OK]   ${slot.id.padEnd(20)} <- ${result.provider.padEnd(7)} (${result.photographer}, ${Math.round(dl.bytes / 1024)} KB)`
      );
      await sleep(180);
    } catch (err) {
      failedCount++;
      console.warn(`  [ERR]  ${slot.id}: ${err.message}`);
    }
  }

  if (!args.dryRun) {
    manifest.updatedAt = new Date().toISOString();
    existingCredits.generatedAt = new Date().toISOString();
    existingCredits.totalDocumentedImages = Object.keys(existingCredits.items).length;

    await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
    const creditsText = JSON.stringify(existingCredits, null, 2) + "\n";
    await fs.writeFile(CREDITS_ROOT_PATH, creditsText, "utf8");
    await fs.writeFile(CREDITS_PUBLIC_PATH, creditsText, "utf8");

    console.log(
      `\nFertig! Geladen: ${fetchedCount}, uebersprungen: ${skippedCount}, fehlgeschlagen: ${failedCount} (Gesamt dokumentiert: ${existingCredits.totalDocumentedImages}/${Object.keys(manifest.slots).length}).`
    );
    console.log(`Manifest aktualisiert: ${path.relative(ROOT, MANIFEST_PATH)}`);
    console.log(`Lizenz-Nachweis geschrieben: MEDIA_CREDITS.json`);
  }
}

main().catch((err) => {
  console.error("Unerwarteter Fehler:", err);
  process.exit(1);
});
