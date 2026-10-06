import type { ListFilters } from "./platformTypes";

export const PLATFORM_API_PATH = "api/v1/platform";
export const MANAGEMENT_API_PATH = `${PLATFORM_API_PATH}/management`;

type ManagementResource = "barns" | "payouts" | "transactions" | "users";

export function managementListQuery(
  resource: ManagementResource,
  filters: ListFilters,
) {
  return {
    url: `${MANAGEMENT_API_PATH}/${resource}`,
    params: Object.fromEntries(
      Object.entries({ per_page: 20, ...filters }).filter(
        ([, value]) => value !== undefined && value !== null && value !== "",
      ),
    ),
  };
}
