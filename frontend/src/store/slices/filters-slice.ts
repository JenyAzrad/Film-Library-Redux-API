import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../index";
import { Film } from "../../types/form-types";

interface FiltersState {
  nameFilter: string;
  authorFilter: string;
  yearFilter: string;
  showFavoritesOnly: boolean;
}

const initialState: FiltersState = {
  nameFilter: "",
  authorFilter: "",
  yearFilter: "",
  showFavoritesOnly: false,
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setNameFilters: (state, action) => {
      state.nameFilter = action.payload;
    },
    setAuthorFilters: (state, action) => {
      state.authorFilter = action.payload;
    },
    setYearFilters: (state, action) => {
      state.yearFilter = action.payload;
    },
    toggleFavoriteFilter: (state) => {
      state.showFavoritesOnly = !state.showFavoritesOnly;
    },
    resetFilters: () => initialState,
  },
});

export const {
  setNameFilters,
  setAuthorFilters,
  setYearFilters,
  toggleFavoriteFilter,
  resetFilters,
} = filtersSlice.actions;

export const selectFilters = (state: RootState) => state.filters;

export const selectNameFilter = (state: RootState) => state.filters.nameFilter;
export const selectAuthorFilter = (state: RootState) =>
  state.filters.authorFilter;
export const selectYearFilter = (state: RootState) => state.filters.yearFilter;
export const selectShowFavoritesOnly = (state: RootState) =>
  state.filters.showFavoritesOnly;

export default filtersSlice.reducer;
