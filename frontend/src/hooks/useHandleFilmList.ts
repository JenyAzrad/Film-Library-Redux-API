import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteFilm,
  toggleFavorite,
  selectFilms,
} from "../store/slices/films-slice";
import {
  selectNameFilter,
  selectAuthorFilter,
  selectYearFilter,
  selectShowFavoritesOnly,
} from "../store/slices/filters-slice";
import { Film } from "../types/form-types";

const useHandleFilmList = () => {
  const dispatch = useDispatch();
  const films: Film[] = useSelector(selectFilms);

  const nameFilter = useSelector(selectNameFilter);
  const authorFilter = useSelector(selectAuthorFilter);
  const yearFilter = useSelector(selectYearFilter);
  const showFavoritesOnly = useSelector(selectShowFavoritesOnly);

  const filteredFilms = useMemo(() => {
    return films.filter((film) => {
      const matchesName = film.name
        .toLowerCase()
        .includes(nameFilter.toLowerCase());
      const matchesAuthor = film.author
        .toLowerCase()
        .includes(authorFilter.toLowerCase());
      const matchesYear =
        (film.year !== undefined &&
          film.year.toString().includes(yearFilter)) ||
        yearFilter === "";
      const matchesFavorite = showFavoritesOnly ? film.isFavorite : true;
      return matchesName && matchesAuthor && matchesYear && matchesFavorite;
    });
  }, [films, nameFilter, authorFilter, yearFilter, showFavoritesOnly]);

  const handleDelete = (id: number) => {
    dispatch(deleteFilm(id));
  };

  const handleToggleFavorite = (id: number) => {
    dispatch(toggleFavorite(id));
  };

  return {
    films: filteredFilms,
    handleDelete,
    handleToggleFavorite,
    nameFilter,
    authorFilter,
    yearFilter,
    showFavoritesOnly,
  };
};

export default useHandleFilmList;
