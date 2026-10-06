import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Admin } from "../services/platformTypes";
import { readStoredSession } from "../services/sessionStorage";

interface AuthState {
  user: Admin | null;
  token: string | null;
}

const storedSession = readStoredSession();
const initialState: AuthState = storedSession
  ? storedSession
  : { user: null, token: null };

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
    },
    updateAdmin: (state, action: PayloadAction<Admin>) => {
      state.user = action.payload;
    },
    clearSession: (state) => {
      state.user = null;
      state.token = null;
    },
  },
});

export const { setSession, updateAdmin, clearSession } = authSlice.actions;
export default authSlice.reducer;
