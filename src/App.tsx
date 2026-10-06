import { RouterProvider } from "react-router-dom";
import router from "./router";

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-50 rounded border border-gray-200 bg-white px-4 py-2 text-blue-700 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to main content
      </a>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
