import { useState } from "react";
import { useDispatch } from "react-redux";
import { addFilm, fetchFilm } from "../store/slices/films-slice";
import data from "../data/films.json";
import createFilmWithId from "../utils/createId";
import { setError } from "../store/slices/error-slice";

export const useHandleFilmForm = () => {
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (name && author && year) {
      const yearNum = parseInt(year);
      if (
        isNaN(yearNum) ||
        yearNum < 1800 ||
        yearNum > new Date().getFullYear() + 1
      ) {
        dispatch(setError("You must provide film name, author, and year"));
        return;
      }
      dispatch(addFilm(createFilmWithId({ name, author, year: yearNum })));
      setName("");
      setAuthor("");
      setYear("");
    } else {
      dispatch(setError("You must provide film name, author, and year"));
    }
  };

  const addRandomFilm = () => {
    const randomeFilm = data[Math.floor(Math.random() * data.length)];
    dispatch(addFilm(createFilmWithId({ ...randomeFilm })));
  };

  const addFilmFromApi = () => {
    dispatch(fetchFilm("http://localhost:4001/random-films-delay") as any);
  };

  return {
    name,
    setName,
    author,
    setAuthor,
    year,
    setYear,
    handleSubmit,
    addRandomFilm,
    addFilmFromApi,
  };
};
