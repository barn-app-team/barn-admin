import type { ReactNode } from "react";
import PageHeader from "../PageHeader";

type DetailField = readonly [label: string, value: ReactNode, wide?: boolean];

export function Details({
  title,
  back,
  fields,
  actions,
  children,
}: {
  title: string;
  back: string;
  fields: DetailField[];
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} backTo={back}>
        {actions}
      </PageHeader>
      <dl className="admin-panel grid gap-6 p-6 md:grid-cols-2">
        {fields.map(([label, value, wide]) => (
          <div key={label} className={wide ? "md:col-span-2" : undefined}>
            <dt className="text-sm font-medium text-gray-500">{label}</dt>
            <dd className="mt-1 min-w-0 break-words">{value ?? "—"}</dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}
