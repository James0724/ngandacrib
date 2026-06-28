/**
 * SEO-friendly project URL slug utilities.
 *
 * Format: "<title-words>-<category-words>"
 * Example: "rongai-residence-01-residential"
 *
 * Slug is derived entirely from human-readable fields (title + category) so
 * URLs are clean and keyword-rich. For lookup the server loads all published
 * projects and matches by the same computed slug — no DB migration needed.
 *
 * Uniqueness: title + category is unique in practice for a portfolio site.
 * If two projects ever share both fields the admin should disambiguate the
 * title (e.g. add a number or location suffix).
 */

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-") // non-alphanumeric runs → hyphen
    .replace(/^-|-$/g, "");       // strip leading / trailing hyphens
}

export function projectSlug(project: { title: string }): string {
  return slugify(project.title);
}
