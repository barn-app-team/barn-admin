import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import { api } from "../services/api";
import toggleSidebarReducer from "../features/toggleSidebarSlice";
import maintenanceReducer from "../features/maintenanceSlice";

const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    auth: authReducer,
    toggleSidebar: toggleSidebarReducer,
    maintenance: maintenanceReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
  devTools: true,
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
