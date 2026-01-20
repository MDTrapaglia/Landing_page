import { cpSync, existsSync, rmSync, mkdirSync } from "fs";
import { join } from "path";

const standaloneDir = ".next/standalone";
const publicSrc = "public";
const publicDest = join(standaloneDir, "public");
const staticSrc = ".next/static";
const staticDest = join(standaloneDir, ".next/static");

if (!existsSync(standaloneDir)) {
  console.warn(`[postbuild] Skipping asset copy: ${standaloneDir} not found (did build run?)`);
  process.exit(0);
}

if (!existsSync(publicSrc)) {
  console.warn(`[postbuild] Skipping public copy: ${publicSrc} folder missing`);
} else {
  rmSync(publicDest, { recursive: true, force: true });
  cpSync(publicSrc, publicDest, { recursive: true });
  console.log(`[postbuild] Copied ${publicSrc} -> ${publicDest}`);
}

if (!existsSync(staticSrc)) {
  console.warn(`[postbuild] Skipping static copy: ${staticSrc} folder missing`);
} else {
  // Ensure .next exists inside standalone
  mkdirSync(join(standaloneDir, ".next"), { recursive: true });
  rmSync(staticDest, { recursive: true, force: true });
  cpSync(staticSrc, staticDest, { recursive: true });
  console.log(`[postbuild] Copied ${staticSrc} -> ${staticDest}`);
}
