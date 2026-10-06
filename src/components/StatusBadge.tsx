import { Badge } from "@mantine/core";
import { formatLabel } from "../util/formatLabel";

const colors: Record<string, string> = {
  active: "green",
  approved: "green",
  completed: "green",
  successful: "green",
  verified: "green",
  credit: "green",
  pending: "yellow",
  reversed: "orange",
  rejected: "red",
  failed: "red",
  deleted: "red",
  debit: "red",
  inactive: "gray",
  closed: "gray",
  unverified: "gray",
};

export default function StatusBadge({
  value,
  label,
}: {
  value: string;
  label?: string;
}) {
  return (
    <Badge
      color={colors[value.toLowerCase()] ?? "blue"}
      variant="light"
      tt="none"
    >
      {label ?? formatLabel(value)}
    </Badge>
  );
}
