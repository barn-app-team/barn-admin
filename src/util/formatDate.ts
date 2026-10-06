export function formatDate(value: string, includeTime = false): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return includeTime
    ? date.toLocaleString("en-NG")
    : date.toLocaleDateString("en-NG");
}
