import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Admin } from "../services/platformTypes";
import { readStoredSession } from "../services/sessionStorage";

export interface AuthState {
  user: Admin | null;
  token: string | null;
  isAuthenticated: boolean;
}

const storedSession = readStoredSession();
const initialState: AuthState = storedSession
  ? { ...storedSession, isAuthenticated: true }
  : { user: null, token: null, isAuthenticated: false };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession: (
      state,
      action: PayloadAction<{ token: string; user: Admin }>,
    ) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isAuthenticated = true;
    },
    updateAdmin: (state, action: PayloadAction<Admin>) => {
      state.user = action.payload;
      state.isAuthenticated = !!state.token;
    },
    clearSession: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.token = null;
    },
  },
});

export const { setSession, updateAdmin, clearSession } = authSlice.actions;
export default authSlice.reducer;
