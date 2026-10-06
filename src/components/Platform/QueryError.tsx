import { Alert, Button } from "@mantine/core";
import { apiError } from "../../util/apiError";
export const QueryError = ({
  error,
  retry,
}: {
  error: unknown;
  retry: () => unknown;
}) => (
  <Alert color="red" title="Unable to load data">
    <p>{apiError(error)}</p>
    <Button
      variant="outline"
      color="red"
      className="mt-3"
      onClick={() => retry()}
    >
      Try again
    </Button>
  </Alert>
);
