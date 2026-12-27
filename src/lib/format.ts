export function slugify(title: string): string {
  const ret = title
    .toLowerCase() // Convert the text to lowercase.
    .replace(/['’]/g, "")
    .normalize("NFD") // Separate accented letters into base letters and accent marks.
    .replace(/[\u0300-\u036f]/g, "") // Remove the accent marks.
    .replace(/[^a-z0-9]+/g, "-") // Replace each run of non-letters or numbers with a hyphen.
    .replace(/^-|-$/g, ""); // Remove a hyphen at the beginning or end.

  return ret;
}

export function formatDueDate(date: Date, now: Date): string {
  return "";
}
