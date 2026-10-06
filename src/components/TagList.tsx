import { Badge } from "@mantine/core";
import { formatLabel } from "../util/formatLabel";

export default function TagList({
  values,
  emptyLabel = "None",
}: {
  values: string[];
  emptyLabel?: string;
}) {
  if (values.length === 0)
    return <span className="text-gray-500">{emptyLabel}</span>;

  return (
    <div className="flex flex-wrap gap-2">
      {values.map((value) => (
        <Badge key={value} color="blue" variant="light" tt="none">
          {formatLabel(value)}
        </Badge>
      ))}
    </div>
  );
}
