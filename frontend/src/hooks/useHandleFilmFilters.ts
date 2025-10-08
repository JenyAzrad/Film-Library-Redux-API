import { useDispatch, useSelector } from "react-redux";
import {
  setNameFilters,
  setAuthorFilters,
  setYearFilters,
  toggleFavoriteFilter,
  resetFilters,
  selectNameFilter,
  selectAuthorFilter,
  selectYearFilter,
  selectShowFavoritesOnly,
} from "../store/slices/filters-slice";

const useHandleFilmFilters = () => {
  const dispatch = useDispatch();
  const nameFilter = useSelector(selectNameFilter);
  const authorFilter = useSelector(selectAuthorFilter);
  const yearFilter = useSelector(selectYearFilter);
  const showFavoritesOnly = useSelector(selectShowFavoritesOnly);

  const handleNameChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    dispatch(setNameFilters(e.target.value));
  };

  const handleAuthorChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    dispatch(setAuthorFilters(e.target.value));
  };

  const handleYearChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    dispatch(setYearFilters(e.target.value));
  };

  const handleToggleFavoriteChange = () => {
    dispatch(toggleFavoriteFilter());
  };

  const handleResetFilters = () => {
    dispatch(resetFilters());
  };

  const hasActiveFilters =
    nameFilter || authorFilter || yearFilter || showFavoritesOnly;
  return {
    nameFilter,
    authorFilter,
    yearFilter,
    showFavoritesOnly,
    hasActiveFilters,
    handleNameChange,
    handleAuthorChange,
    handleYearChange,
    handleToggleFavoriteChange,
    handleResetFilters,
  };
};

export default useHandleFilmFilters;
