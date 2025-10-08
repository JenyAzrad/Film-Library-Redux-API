import { Film } from "../types/form-types";

const createFilmWithId = ({ name, author, year }: Film) => {
  const numberRandom = Math.floor(Math.random() * 10000);
  return {
    name,
    author,
    year,
    id: Date.now() + numberRandom,
    isFavorite: false,
  };
};
export default createFilmWithId;
