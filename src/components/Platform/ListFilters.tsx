import { NumberInput, Select, TextInput } from "@mantine/core";
import type { ListFilters } from "../../services/platformTypes";
import { formatLabel } from "../../util/formatLabel";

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
    <div className="admin-panel grid items-end gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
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
          data={statuses.map((status) => ({
            value: status,
            label: formatLabel(status),
          }))}
          label="Status"
          placeholder="All"
          value={filters.status ?? null}
          onChange={(status) => onChange({ status })}
          withinPortal
          dropdownPosition="bottom"
        />
      )}
      {types.length > 0 && (
        <Select
          name="type"
          clearable
          data={types.map((type) => ({
            value: type,
            label: formatLabel(type),
          }))}
          label="Type"
          placeholder="All"
          value={filters.type ?? null}
          onChange={(type) => onChange({ type })}
          withinPortal
          dropdownPosition="bottom"
        />
      )}
      {channels.length > 0 && (
        <Select
          name="channel"
          clearable
          data={channels.map((channel) => ({
            value: channel,
            label: formatLabel(channel),
          }))}
          label="Channel"
          placeholder="All"
          value={filters.channel ?? null}
          onChange={(channel) => onChange({ channel })}
          withinPortal
          dropdownPosition="bottom"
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
