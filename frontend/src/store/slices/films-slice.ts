import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../index";
import axios from "axios";
import createFilmWithId from "../../utils/createId";
import { Film } from "../../types/form-types";
import { setError } from "./error-slice";

interface FilmsState {
  films: Film[];
  isLoadingViaAPI: boolean;
}

const initialState: FilmsState = {
  films: [],
  isLoadingViaAPI: false,
};

export const fetchFilm = createAsyncThunk(
  "films/fetchFilm",
  async (url: string, thunkAPI) => {
    try {
      const res = await axios.get(url);
      return res.data;
    } catch (error: string | any) {
      thunkAPI.dispatch(setError(error.message));
      throw error;
    }
  }
);

const filmsSlice = createSlice({
  name: "films",
  initialState,
  reducers: {
    addFilm: (state, action: PayloadAction<Film>) => {
      state.films.push(action.payload);
    },
    deleteFilm: (state, action: PayloadAction<number>) => {
      return {
        ...state,
        films: state.films.filter((film) => film.id !== action.payload),
      };
    },
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const film = state.films.find((film) => film.id === action.payload);
      if (film) {
        film.isFavorite = !film.isFavorite;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchFilm.pending, (state) => {
      state.isLoadingViaAPI = true;
    });
    builder.addCase(fetchFilm.fulfilled, (state, action) => {
      state.isLoadingViaAPI = false;
      if (
        action.payload?.name &&
        action.payload?.author &&
        action.payload?.year
      ) {
        state.films.push(createFilmWithId(action.payload));
      }
    });
    builder.addCase(fetchFilm.rejected, (state, action) => {
      state.isLoadingViaAPI = false;
    });
  },
});

export const { addFilm, deleteFilm, toggleFavorite } = filmsSlice.actions;

export const selectFilms = (state: RootState) => state.films.films;
export const selectIsLoadingViaAPI = (state: RootState) =>
  state.films.isLoadingViaAPI;

export default filmsSlice.reducer;
