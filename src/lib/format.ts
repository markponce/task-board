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

export function formatDueDate(dueDate: Date, nowDate: Date): string {
  const dueDay = Date.UTC(
    dueDate.getFullYear(),
    dueDate.getMonth(),
    dueDate.getDate(),
  );
  const today = Date.UTC(
    nowDate.getFullYear(),
    nowDate.getMonth(),
    nowDate.getDate(),
  );

  const days = (dueDay - today) / 86_400_000;

  if (days >= 0) {
    switch (days) {
      case 0:
        return "Today";
      case 1:
        return "Tomorrow";
      default:
        return `In ${days} days`;
    }
  } else {
    const absDays = Math.abs(days);
    if (absDays === 1) {
      return `${absDays} day overdue`;
    }
  }

  return "";
}
