import fs from "node:fs";
import path from "node:path";

const IMAGE_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".avif",
  ".gif",
  ".svg",
]);

function sortImageFiles(files: string[]): string[] {
  return [...files].sort((a, b) => {
    const aLower = a.toLowerCase();
    const bLower = b.toLowerCase();

    const priority = (name: string) => {
      if (name.startsWith("cover.") || name.startsWith("cover-")) return 0;
      if (name.startsWith("portrait.") || name.startsWith("portrait-")) return 1;
      if (name.startsWith("01") || name.startsWith("1-") || name.startsWith("1.")) return 2;
      return 3;
    };

    const pa = priority(aLower);
    const pb = priority(bLower);
    if (pa !== pb) return pa - pb;
    return aLower.localeCompare(bLower);
  });
}

function readImagesInDir(dirPath: string): string[] {
  try {
    if (!fs.existsSync(dirPath)) return [];
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    const files = entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name);
    return sortImageFiles(files);
  } catch {
    return [];
  }
}

/**
 * Automatically discovers Bryan's hero portrait from `public/images/profile/`.
 * Drop any image into that folder (naming it `portrait.*` gives it top priority).
 */
export function getProfileImage(): string | null {
  const dir = path.join(process.cwd(), "public", "images", "profile");
  const files = readImagesInDir(dir);
  if (files.length === 0) return null;
  return `/images/profile/${encodeURIComponent(files[0])}`;
}

/**
 * Automatically discovers all images inside `public/images/projects/<slug>/`.
 * Naming a file `cover.*` or `01-*` places it first as the card cover image.
 */
export function getProjectImages(slug: string): string[] {
  const dir = path.join(process.cwd(), "public", "images", "projects", slug);
  const files = readImagesInDir(dir);
  return files.map(
    (file) => `/images/projects/${encodeURIComponent(slug)}/${encodeURIComponent(file)}`
  );
}

/**
 * Builds a slug -> image URL list map on the server at build/request time.
 */
export function getAllProjectImagesMap(slugs: string[]): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const slug of slugs) {
    map[slug] = getProjectImages(slug);
  }
  return map;
}

/**
 * Automatically discovers all images inside `public/images/volunteering/<slug>/`.
 * Naming a file `cover.*` or `01-*` places it first as the card cover image.
 */
export function getVolunteeringImages(slug: string): string[] {
  const dir = path.join(process.cwd(), "public", "images", "volunteering", slug);
  const files = readImagesInDir(dir);
  return files.map(
    (file) => `/images/volunteering/${encodeURIComponent(slug)}/${encodeURIComponent(file)}`
  );
}

/**
 * Builds a slug -> volunteering image URL list map on the server at build/request time.
 */
export function getVolunteeringImagesMap(slugs: string[]): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const slug of slugs) {
    map[slug] = getVolunteeringImages(slug);
  }
  return map;
}
