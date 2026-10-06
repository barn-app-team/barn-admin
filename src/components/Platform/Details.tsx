import type { ReactNode } from "react";
import PageHeader from "../PageHeader";

type DetailField = readonly [label: string, value: ReactNode];

export function Details({
  title,
  back,
  fields,
  children,
}: {
  title: string;
  back: string;
  fields: DetailField[];
  children?: ReactNode;
}) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} backTo={back} />
      <dl className="grid gap-6 rounded-xl bg-white p-6 md:grid-cols-2">
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-gray-500">{label}</dt>
            <dd className="mt-1 break-words">{value ?? "—"}</dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}
