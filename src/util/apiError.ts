export function apiError(error: unknown): string {
  if (typeof error !== "object" || error === null)
    return "Something went wrong. Please try again.";
  if (
    "data" in error &&
    typeof error.data === "object" &&
    error.data !== null
  ) {
    const data = error.data;
    if ("data" in data && typeof data.data === "object" && data.data !== null) {
      const details = data.data;
      if (
        "errors" in details &&
        typeof details.errors === "object" &&
        details.errors !== null
      ) {
        const messages = Object.values(details.errors)
          .flat()
          .filter((value): value is string => typeof value === "string");
        if (messages.length) return messages.join(" ");
      }
      if ("reason" in details && typeof details.reason === "string")
        return details.reason;
    }
    if ("message" in data && typeof data.message === "string")
      return data.message;
  }
  return "Unable to reach the API. Please try again.";
}
