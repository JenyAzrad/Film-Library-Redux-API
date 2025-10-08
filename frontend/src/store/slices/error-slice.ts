import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ErrorState {
  errorMessage: string;
}

const initialState: ErrorState = {
  errorMessage: "",
};

const errorSlice = createSlice({
  name: "error",
  initialState,
  reducers: {
    setError: (state, action: PayloadAction<string>) => {
      state.errorMessage = action.payload;
    },
    clearError: (state) => {
      state.errorMessage = "";
    },
  },
});

export const { setError, clearError } = errorSlice.actions;
export const selectErrorMessage = (state: { error: ErrorState }) =>
  state.error.errorMessage;

export default errorSlice.reducer;
