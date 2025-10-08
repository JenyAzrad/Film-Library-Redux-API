import styles from "./film-list.module.scss";
import texts from "./film-list.text.json";

import useHandleFilmList from "../../hooks/useHandleFilmList";
import { FaFilm } from "react-icons/fa";
import FilmListItem from "../film-list-item/film-list-item";
import { Icon } from "../icon/icon";

export default function FilmList() {
  const { films } = useHandleFilmList();

  if (films.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <Icon icon={FaFilm} size={48} />
        </div>
        <h3>{texts.noFilmsMessage}</h3>
        <p>{films.length === 0 ? texts.addFilm : texts.noFilmsMatching}</p>
      </div>
    );
  }

  return (
    <div className={styles.filmListContainer}>
      <div className={styles.listHeader}>
        <div className={styles.listTitle}>
          <span className={styles.titleIcon}>
            <Icon icon={FaFilm} size={48} />
          </span>
          <h2>{texts.title}</h2>
          <span className={styles.count}>
            ({films.length} {films.length === 1 ? "film" : "films"})
          </span>
        </div>
      </div>
      <ul className={styles.filmsGrid}>
        {films.map((film) => (
          <FilmListItem key={film.id} film={film} />
        ))}
      </ul>
    </div>
  );
}
