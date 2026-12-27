export function slugify(title: string): string {
  const ret = title
    .toLowerCase()
    .trim() // Removes spaces at both ends
    // .replace(/[^a-z0-9\s-]/g, "") // Removes special characters
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return ret;
}
