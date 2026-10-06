import { Button } from "@mantine/core";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type PageHeaderProps = {
  title: string;
  backTo?: string;
  children?: ReactNode;
};

export default function PageHeader({
  title,
  backTo,
  children,
}: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-xl font-bold">{title}</h1>
      {backTo ? (
        <Button component={Link} to={backTo} variant="outline">
          Back
        </Button>
      ) : (
        children
      )}
    </div>
  );
}
