import { createSlice } from "@reduxjs/toolkit";

export interface maintenanceState {
  value: "active" | "inactive";
}

const initialState: maintenanceState = {
  value: "inactive",
};

export const maintenanceSlice = createSlice({
  name: "maintenance",
  initialState,
  reducers: {
    setMaintenanceState: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { setMaintenanceState } = maintenanceSlice.actions;

export default maintenanceSlice.reducer;
