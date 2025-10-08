import { Film } from "../../types/form-types";
import styles from "./film-list-item.module.scss";
import cn from "classnames";
import useHandleFilmList from "../../hooks/useHandleFilmList";
import { FaStar, FaTrash } from "react-icons/fa";
import { Icon } from "../icon/icon";

const FilmListItem = ({ film }: { film: Film }) => {
  const { handleDelete, handleToggleFavorite } = useHandleFilmList();

  return (
    <li
      className={`${styles.filmItem} ${film.isFavorite ? styles.favorite : ""}`}
    >
      <div className={styles.filmContent}>
        <div className={styles.filmInfo}>
          <h3 className={styles.filmTitle}>{film.name}</h3>
          <p className={styles.filmDetails}>
            <span className={styles.space}>by</span>
            <span className={cn(styles.author, styles.space)}>
              {film.author}
            </span>
            <span className={styles.space}>in</span>
            <span className={styles.year}>{film.year}</span>
          </p>
        </div>

        <div className={styles.filmActions}>
          <button
            className={`${styles.favoriteButton} ${
              film.isFavorite ? styles.active : ""
            }`}
            onClick={() => handleToggleFavorite(film.id!)}
          >
            <Icon icon={FaStar} size={38} />
          </button>

          <button
            className={styles.deleteButton}
            onClick={() => handleDelete(film.id!)}
          >
            <Icon icon={FaTrash} size={20} />
          </button>
        </div>
      </div>
    </li>
  );
};

export default FilmListItem;
