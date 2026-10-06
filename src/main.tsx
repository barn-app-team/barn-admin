import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App.tsx";
import "./index.css";
import store from "./app/store";

const root = document.getElementById("root");

if (!root) throw new Error("Unable to find the application root element.");

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <MantineProvider
      withGlobalStyles
      withNormalizeCSS
      theme={{
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
        shadows: {
          xs: "none",
          sm: "none",
          md: "none",
          lg: "none",
          xl: "none",
        },
      }}
    >
      <Provider store={store}>
        <Notifications />
        <App />
      </Provider>
    </MantineProvider>
  </React.StrictMode>,
);
