import { ScrollArea, Table } from "@mantine/core";
import type { ReactElement } from "react";

type DataTableProps = {
  label: string;
  headers: readonly string[];
  rows: readonly ReactElement[];
};

export default function DataTable({ label, headers, rows }: DataTableProps) {
  return (
    <ScrollArea className="rounded-lg border bg-white">
      <Table aria-label={label} horizontalSpacing="md" verticalSpacing="md">
        <thead className="bg-gray-50">
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length > 0 ? (
            rows
          ) : (
            <tr>
              <td
                colSpan={headers.length}
                className="py-10 text-center text-gray-500"
              >
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </ScrollArea>
  );
}
