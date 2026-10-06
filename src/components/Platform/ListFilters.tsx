import { NumberInput, Select, TextInput } from "@mantine/core";
import type { ListFilters } from "../../services/platformTypes";

type ListFiltersProps = {
  resourceName: string;
  filters: ListFilters;
  onChange: (patch: ListFilters) => void;
  statuses?: readonly string[];
  types?: readonly string[];
  channels?: readonly string[];
  showAmounts?: boolean;
};

export default function ListFiltersBar({
  resourceName,
  filters,
  onChange,
  statuses = [],
  types = [],
  channels = [],
  showAmounts = false,
}: ListFiltersProps) {
  const amount = (value: number | "") => (value === "" ? undefined : value);

  return (
    <div className="flex flex-wrap items-end gap-4">
      <TextInput
        name="search"
        autoComplete="off"
        label="Search"
        placeholder={`Search ${resourceName.toLowerCase()}…`}
        value={filters.search ?? ""}
        onChange={(event) => onChange({ search: event.currentTarget.value })}
      />
      {statuses.length > 0 && (
        <Select
          name="status"
          clearable
          data={[...statuses]}
          label="Status"
          placeholder="All"
          value={filters.status ?? null}
          onChange={(status) => onChange({ status })}
        />
      )}
      {types.length > 0 && (
        <Select
          name="type"
          clearable
          data={[...types]}
          label="Type"
          placeholder="All"
          value={filters.type ?? null}
          onChange={(type) => onChange({ type })}
        />
      )}
      {channels.length > 0 && (
        <Select
          name="channel"
          clearable
          data={[...channels]}
          label="Channel"
          placeholder="All"
          value={filters.channel ?? null}
          onChange={(channel) => onChange({ channel })}
        />
      )}
      {showAmounts && (
        <>
          <NumberInput
            name="min_amount"
            min={0}
            label="Minimum amount (NGN)"
            value={filters.min_amount ?? ""}
            onChange={(value) => onChange({ min_amount: amount(value) })}
          />
          <NumberInput
            name="max_amount"
            min={0}
            label="Maximum amount (NGN)"
            value={filters.max_amount ?? ""}
            onChange={(value) => onChange({ max_amount: amount(value) })}
          />
        </>
      )}
    </div>
  );
}
