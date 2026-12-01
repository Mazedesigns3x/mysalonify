#!/usr/bin/env node
/**
 * MySalonify 1-Klick-Bildtausch-Skript (Weg 1)
 *
 * Liest ../Framer_Referenzbilder/image_map.json sowie alle neuen Bilder aus
 * ../Framer_Referenzbilder/NEUE_KI_BILDER_HIER_REIN/<site>/ (erkannt an der
 * fuehrenden Nummer 01, 02, ...) und tauscht automatisch ALLE zugehoerigen
 * Framer-Bilddateien + Responsive-Varianten (.w512, .w1024, .w2048, .w4096)
 * im Projekt aus. Bei anderem Dateiformat (z. B. .png/.webp statt .jpg) werden
 * HTML- und Framer-MJS-Referenzen fuer diese Site automatisch mit angepasst.
 *
 * Nutzung:
 *   npm run swap-images
 *   node scripts/swap-ai-images.mjs --dry-run
 *   node scripts/swap-ai-images.mjs --ref-dir="C:/pfad/zu/Framer_Referenzbilder"
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");
const refDirArg = args.find((a) => a.startsWith("--ref-dir="))?.slice("--ref-dir=".length);
const REF_DIR = refDirArg
  ? path.resolve(refDirArg)
  : path.resolve(REPO_ROOT, "..", "Framer_Referenzbilder");

const IMAGE_MAP_PATH = path.join(REF_DIR, "image_map.json");
const INPUT_ROOT = path.join(REF_DIR, "NEUE_KI_BILDER_HIER_REIN");

const VALID_EXTS = new Set(["jpg", "jpeg", "png", "webp", "avif"]);

// Site metadata: maps image_map group key -> HTML file, Framer siteId folder, and isolated shared baseId prefixes
const SITE_META = {
  "00_MySalonify_Hauptseite": {
    htmlFile: path.join(REPO_ROOT, "content", "framer", "home.html"),
    siteMirrorDir: path.join(REPO_ROOT, "public", "mirror", "framerusercontent.com", "sites", "4nGfXO2jhGvZ6oXKgHjc0y"),
    renames: {},
  },
  "01_Atelier_Barbers": {
    htmlFile: path.join(REPO_ROOT, "content", "framer", "demos", "atelier-barbers.html"),
    siteMirrorDir: path.join(REPO_ROOT, "public", "mirror", "framerusercontent.com", "sites", "35lPEQUuoQYgE4Uoe3VME4"),
    renames: {},
  },
  "02_Scissor": {
    htmlFile: path.join(REPO_ROOT, "content", "framer", "demos", "scissor.html"),
    siteMirrorDir: path.join(REPO_ROOT, "public", "mirror", "framerusercontent.com", "sites", "1pXLUedIlFH35Q9IYFIDbH"),
    renames: {},
  },
  "03_Strop": {
    htmlFile: path.join(REPO_ROOT, "content", "framer", "demos", "strop.html"),
    siteMirrorDir: path.join(REPO_ROOT, "public", "mirror", "framerusercontent.com", "sites", "7FsStRqD9zphQTdwShDfaN"),
    renames: {
      GfGkADagM4KEibNcIiRUWlfrR0: "strop_GfGkADagM4KEibNcIiRUWlfrR0",
    },
  },
  "04_Ace_Barbers": {
    htmlFile: path.join(REPO_ROOT, "content", "framer", "demos", "ace-barbers.html"),
    siteMirrorDir: path.join(REPO_ROOT, "public", "mirror", "framerusercontent.com", "sites", "FIgx6w1OWZThdngfx4nMg"),
    renames: {},
  },
  "05_Silenus": {
    htmlFile: path.join(REPO_ROOT, "content", "framer", "demos", "silenus.html"),
    siteMirrorDir: path.join(REPO_ROOT, "public", "mirror", "framerusercontent.com", "sites", "3dNQQtBU58vO02vtNAoTAz"),
    renames: {
      "4AWOl6uWDc2mdS1ElHtONZjq4": "silenus_4AWOl6uWDc2mdS1ElHtONZjq4",
      kO7bJslT0xTr5Pxkcx1tXNclUg: "silenus_kO7bJslT0xTr5Pxkcx1tXNclUg",
    },
  },
};

function normalizeExt(fileName) {
  const ext = path.extname(fileName).replace(/^\./, "").toLowerCase();
  return ext === "jpeg" ? "jpg" : ext;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^$()|[\]\\]/g, "\\$&");
}

function collectTextFiles(meta) {
  const files = [];
  if (meta.htmlFile && fs.existsSync(meta.htmlFile)) {
    files.push(meta.htmlFile);
  }
  if (meta.siteMirrorDir && fs.existsSync(meta.siteMirrorDir)) {
    for (const name of fs.readdirSync(meta.siteMirrorDir)) {
      if (name.endsWith(".mjs") || name.endsWith(".js") || name.endsWith(".css")) {
        files.push(path.join(meta.siteMirrorDir, name));
      }
    }
  }
  return files;
}

function mapOriginalVariantToMirrorRel(variantPath, renames) {
  const rel = variantPath.replace(/^(?:site|templates\/[^/]+\/de)\/public\/mirror\//, "");
  let mapped = rel;
  for (const [from, to] of Object.entries(renames)) {
    if (mapped.includes(from)) {
      mapped = mapped.split(from).join(to);
    }
  }
  return mapped;
}

function main() {
  if (!fs.existsSync(IMAGE_MAP_PATH)) {
    console.error(`FEHLER: image_map.json nicht gefunden unter: ${IMAGE_MAP_PATH}`);
    process.exit(1);
  }
  if (!fs.existsSync(INPUT_ROOT)) {
    console.error(`FEHLER: Eingabeordner nicht gefunden unter: ${INPUT_ROOT}`);
    process.exit(1);
  }

  const imageMap = JSON.parse(fs.readFileSync(IMAGE_MAP_PATH, "utf8"));
  console.log(`MySalonify Bildtausch ${DRY_RUN ? "(DRY-RUN ? keine Dateien werden veraendert)" : "(LIVE)"}`);
  console.log(`Referenzordner: ${REF_DIR}\n`);

  let totalSlotsSwapped = 0;
  let totalFilesWritten = 0;
  let totalRefsUpdated = 0;

  for (const group of imageMap) {
    const meta = SITE_META[group.key];
    if (!meta) {
      console.warn(`Ueberspringe unbekannte Gruppe: ${group.key}`);
      continue;
    }

    const siteInputDir = path.join(INPUT_ROOT, group.key);
    if (!fs.existsSync(siteInputDir)) {
      console.log(`[${group.key}] Kein Eingabeordner vorhanden ? uebersprungen.`);
      continue;
    }

    // Collect candidate image files by leading number (e.g. "01_hero.png", "02.jpg", "2_barber.webp")
    const inputByNum = new Map();
    for (const fileName of fs.readdirSync(siteInputDir)) {
      const fullPath = path.join(siteInputDir, fileName);
      if (!fs.statSync(fullPath).isFile()) continue;
      const rawExt = path.extname(fileName).replace(/^\./, "").toLowerCase();
      if (!VALID_EXTS.has(rawExt)) continue;
      const match = fileName.match(/^(\d{1,3})(?:[^0-9]|$)/);
      if (!match) continue;
      const numKey = match[1].padStart(2, "0");
      if (!inputByNum.has(numKey)) {
        inputByNum.set(numKey, { fileName, fullPath, ext: normalizeExt(fileName), rawExt });
      }
    }

    if (inputByNum.size === 0) {
      console.log(`[${group.key}] 0 neue Bilder abgelegt.`);
      continue;
    }

    const entryByNum = new Map(group.entries.map((e) => [String(e.num).padStart(2, "0"), e]));
    const textFiles = collectTextFiles(meta);
    const textCache = new Map();
    const getText = (f) => {
      if (!textCache.has(f)) textCache.set(f, fs.readFileSync(f, "utf8"));
      return textCache.get(f);
    };
    const dirtyTextFiles = new Set();

    let groupSwapped = 0;
    let groupVariants = 0;

    for (const [numKey, src] of [...inputByNum.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
      const entry = entryByNum.get(numKey);
      if (!entry) {
        console.warn(`  [${group.key}] Nr. ${numKey} (${src.fileName}): Keine Zuordnung in image_map.json gefunden.`);
        continue;
      }

      const effectiveBaseId = meta.renames[entry.baseId] || entry.baseId;
      const srcBytes = fs.readFileSync(src.fullPath);

      // Build list of target variant directories + stems (without extension)
      const targetStems = new Set();
      for (const origVar of entry.originalVariants || []) {
        const mirrorRel = mapOriginalVariantToMirrorRel(origVar, meta.renames);
        const noExt = mirrorRel.replace(/\.[^.]+$/, "");
        targetStems.add(noExt);
      }

      let anyExtChanged = false;
      for (const stemRel of targetStems) {
        const targetDir = path.join(REPO_ROOT, "public", "mirror", path.dirname(stemRel));
        const baseName = path.basename(stemRel);
        const newTargetPath = path.join(targetDir, `${baseName}.${src.ext}`);

        // Remove any previous format file for the exact same stem (e.g. .jpg when switching to .png)
        if (fs.existsSync(targetDir)) {
          for (const oldExt of VALID_EXTS) {
            if (oldExt === src.ext) continue;
            const oldPath = path.join(targetDir, `${baseName}.${oldExt}`);
            if (fs.existsSync(oldPath)) {
              anyExtChanged = true;
              if (!DRY_RUN) fs.unlinkSync(oldPath);
            }
          }
        }

        if (!DRY_RUN) {
          fs.mkdirSync(targetDir, { recursive: true });
          fs.writeFileSync(newTargetPath, srcBytes);
        }
        groupVariants++;
        totalFilesWritten++;
      }

      // If extension differs from original (or a previous swap), update all HTML & site MJS refs for effectiveBaseId
      if (anyExtChanged || src.ext !== normalizeExt("x." + entry.ext)) {
        const refRegex = new RegExp(
          `(${escapeRegExp(effectiveBaseId)}(?:\\.w\\d+)?)\\.(jpg|jpeg|png|webp|avif)`,
          "gi"
        );
        for (const tf of textFiles) {
          const prev = getText(tf);
          let count = 0;
          const next = prev.replace(refRegex, (_m, stem, oldExt) => {
            if (oldExt.toLowerCase() === src.ext) return _m;
            count++;
            return `${stem}.${src.ext}`;
          });
          if (count > 0) {
            textCache.set(tf, next);
            dirtyTextFiles.add(tf);
            totalRefsUpdated += count;
          }
        }
      }

      groupSwapped++;
      totalSlotsSwapped++;
      console.log(
        `  [${group.key}] #${numKey} ${src.fileName} -> ${effectiveBaseId} (${targetStems.size} Varianten, Format: .${src.ext})`
      );
    }

    if (!DRY_RUN) {
      for (const tf of dirtyTextFiles) {
        fs.writeFileSync(tf, textCache.get(tf), "utf8");
      }
    }

    console.log(`[${group.key}] Fertig: ${groupSwapped} Bilder getauscht (${groupVariants} Dateien).`);
  }

  console.log("\n========================================");
  console.log(`Ergebnis ${DRY_RUN ? "(DRY-RUN)" : "(GESPEICHERT)"}:`);
  console.log(`  Bild-Slots getauscht:   ${totalSlotsSwapped}`);
  console.log(`  Dateien geschrieben:    ${totalFilesWritten}`);
  console.log(`  HTML/MJS-Refs angepasst:${totalRefsUpdated}`);
  console.log("========================================");
}

main();
