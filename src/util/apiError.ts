type ApiFailure = {
  data?: {
    message?: string;
    data?: {
      errors?: Record<string, string[]>;
      reason?: string;
    };
  };
};

export function apiError(error: unknown): string {
  const response = error as ApiFailure | undefined;
  const details = response?.data?.data;
  const validationMessage = details?.errors
    ? Object.values(details.errors).flat().join(" ")
    : undefined;

  if (validationMessage) return validationMessage;
  if (details?.reason) return details.reason;
  if (response?.data?.message) return response.data.message;

  return "Unable to reach the API. Please try again.";
}
