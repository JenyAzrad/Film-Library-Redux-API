import { configureStore } from "@reduxjs/toolkit";
import filmsReducer from "./slices/films-slice";
import filtersReducer from "./slices/filters-slice";
import errorSlice from "./slices/error-slice";

export const store = configureStore({
  reducer: {
    films: filmsReducer,
    filters: filtersReducer,
    error: errorSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
