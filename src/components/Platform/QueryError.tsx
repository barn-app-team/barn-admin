import { Alert, Button } from "@mantine/core";
import { IconRefresh } from "@tabler/icons-react";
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
      leftIcon={<IconRefresh size={16} aria-hidden="true" />}
      onClick={() => retry()}
    >
      Try again
    </Button>
  </Alert>
);
