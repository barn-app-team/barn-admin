import { ScrollArea, Table } from "@mantine/core";
import { IconInbox } from "@tabler/icons-react";
import type { ReactElement } from "react";

type DataTableProps = {
  label: string;
  headers: readonly string[];
  rows: readonly ReactElement[];
  emptyMessage?: string;
};

export default function DataTable({
  label,
  headers,
  rows,
  emptyMessage = "No results found",
}: DataTableProps) {
  return (
    <ScrollArea className="admin-panel">
      <Table
        aria-label={label}
        horizontalSpacing="md"
        verticalSpacing="md"
        highlightOnHover
      >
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
                <div className="flex flex-col items-center gap-2">
                  <IconInbox
                    size={28}
                    className="text-gray-400"
                    aria-hidden="true"
                  />
                  <span>{emptyMessage}</span>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </ScrollArea>
  );
}
