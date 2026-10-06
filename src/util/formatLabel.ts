export function formatLabel(value: string): string {
  const label = value.replace(/[-_]+/g, " ").trim();

  return label.charAt(0).toUpperCase() + label.slice(1);
}
