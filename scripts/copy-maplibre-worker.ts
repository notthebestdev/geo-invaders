#!/usr/bin/env node

/**
 * Copies the MapLibre worker script into the public folder.
 *
 * MapLibre builds its worker URL from `import.meta.url`, which the production
 * bundler rewrites to an invalid value. The app then loads the page HTML as a
 * worker and the map stays blank. Serving the worker from a stable public path
 * and calling `setWorkerUrl` fixes this.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const source = path.join(
    __dirname,
    "..",
    "node_modules",
    "maplibre-gl",
    "dist",
    "maplibre-gl-worker.mjs",
);
const target = path.join(__dirname, "..", "public", "maplibre-gl-worker.mjs");

fs.copyFileSync(source, target);

console.log("✓ Copied MapLibre worker to public/maplibre-gl-worker.mjs");
