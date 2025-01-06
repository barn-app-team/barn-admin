import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

const token = JSON.parse(localStorage.getItem("token") as string);
const user = JSON.parse(localStorage.getItem("user") as string);

const initialState: AuthState = {
  user: user ?? null,
  token: token ?? "",
  isAuthenticated: (!!token && !!user) ?? false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthState: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.token = null;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
  },
});

export const { setAuthState, logout, setToken } = authSlice.actions;

export default authSlice.reducer;
