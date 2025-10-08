import styles from "./film-filters.module.scss";
import { generateYears } from "../../utils/generateYears";
import cn from "classnames";
import useHandleFilmFilters from "../../hooks/useHandleFilmFilters";
import texts from "./film-filters.text.json";
import { FaFilter, FaStar, FaTimes } from "react-icons/fa";
import { Icon } from "../icon/icon";

const FilmFilters = () => {
  const {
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
  } = useHandleFilmFilters();

  return (
    <div className={styles.filmFiltersContainer}>
      <div className={styles.formHeader}>
        <Icon icon={FaFilter} className={styles.icon} size={20} />
        <h2 className={styles.title}>{texts.title}</h2>
      </div>
      <div className={styles.fieldsContainer}>
        <div className={styles.fieldGroup}>
          <label htmlFor="nameFilter" className={styles.label}>
            {texts.fieldName}
          </label>
          <input
            type="text"
            id="nameFilter"
            value={nameFilter}
            className={styles.input}
            placeholder="Search by film name..."
            onChange={(e) => handleNameChange(e)}
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="authorFilter" className={styles.label}>
            {texts.fieldAuthor}
          </label>
          <input
            type="text"
            id="authorFilter"
            value={authorFilter}
            className={styles.input}
            placeholder="Search by film author..."
            onChange={(e) => handleAuthorChange(e)}
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="yearFilter" className={styles.label}>
            {texts.fieldYear}
          </label>
          <select
            id="yearFilter"
            name="yearFilter"
            className={styles.input}
            value={yearFilter}
            onChange={(e) => handleYearChange(e)}
          >
            <option value="">Select year</option>
            {generateYears().map((yearOption) => (
              <option key={yearOption} value={yearOption}>
                {yearOption}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.actionBtn}>
          <div className={styles.favoritesToggle}>
            <button
              className={`${styles.favoritesButton} ${
                showFavoritesOnly ? styles.active : ""
              }`}
              onClick={handleToggleFavoriteChange}
            >
              <Icon icon={FaStar} size={16} />
              <span>Show Favorites Only</span>
            </button>
          </div>
          {hasActiveFilters && (
            <div className={styles.clearFilters}>
              <button
                className={styles.clearButton}
                onClick={handleResetFilters}
              >
                <Icon icon={FaTimes} size={16} />
                {texts.clearBtn}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilmFilters;
