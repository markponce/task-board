export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim() // Removes spaces at both ends
    .replace(/[^a-z0-9\s-]/g, "") // Removes special characters
    .trim()
    .replace(/\s+/g, "-");
}
