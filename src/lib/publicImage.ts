import { existsSync } from "fs";
import path from "path";

/**
 * Resolves a path under /public to a usable <Image src> if the file actually
 * exists on disk, otherwise returns null so callers can fall back to a
 * placeholder. Server-only (uses fs), so call it from server components or
 * pages and pass the resolved string down as a prop to client components.
 */
export function resolvePublicImage(relativePath: string): string | null {
  const normalized = relativePath.startsWith("/") ? relativePath.slice(1) : relativePath;
  const absolutePath = path.join(process.cwd(), "public", normalized);
  return existsSync(absolutePath) ? `/${normalized}` : null;
}
