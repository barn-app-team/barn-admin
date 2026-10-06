import { Button } from "@mantine/core";
import { Link, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  const notFound =
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    error.status === 404;

  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center p-6 text-center"
      tabIndex={-1}
    >
      <div>
        <p className="text-sm font-medium text-blue-600">
          {notFound ? "404" : "Application error"}
        </p>
        <h1 className="mt-2 text-3xl font-bold">
          {notFound ? "Page not found" : "Something went wrong"}
        </h1>
        <p className="mt-3 text-gray-500">
          {notFound
            ? "The page you requested does not exist."
            : "Reload the page or return to the dashboard."}
        </p>
        <Button component={Link} to="/" className="mt-6">
          Return to dashboard
        </Button>
      </div>
    </main>
  );
}
