import fs from "node:fs";
import path from "node:path";
import type { TurntableManifest } from "@/components/site/turntable";

/** Reads public/turntable/manifest.json (made by `npm run turntable`). Server only. */
export function readTurntableManifest(): TurntableManifest | null {
  try {
    const file = path.join(process.cwd(), "public", "turntable", "manifest.json");
    return JSON.parse(fs.readFileSync(file, "utf8")) as TurntableManifest;
  } catch {
    return null;
  }
}
