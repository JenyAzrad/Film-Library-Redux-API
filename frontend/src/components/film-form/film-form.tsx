import styles from "./film-form.module.scss";
import cn from "classnames";
import texts from "./film-form.text.json";
import { useHandleFilmForm } from "../../hooks/useHandleFilmForm";
import { generateYears } from "../../utils/generateYears";
import { FaPlusCircle, FaSpider, FaSpinner } from "react-icons/fa";
import { Icon } from "../icon/icon";
import { selectIsLoadingViaAPI } from "../../store/slices/films-slice";
import { useSelector } from "react-redux";

export default function FilmForm() {
  const {
    name,
    setName,
    author,
    setAuthor,
    year,
    setYear,
    handleSubmit,
    addRandomFilm,
    addFilmFromApi,
  } = useHandleFilmForm();

  const isLoading = useSelector(selectIsLoadingViaAPI);

  return (
    <div className={styles.filmFormContainer}>
      <div className={styles.formHeader}>
        <Icon icon={FaPlusCircle} className={styles.icon} size={24} />
        <h2 className={styles.title}>{texts.title}</h2>
      </div>

      <form className={styles.filmForm} onSubmit={handleSubmit}>
        <div className={styles.fieldsContainer}>
          <div className={styles.fieldGroup}>
            <label htmlFor="name" className={styles.label}>
              {texts.fields[0].label}
            </label>
            <input
              type="text"
              id="name"
              className={styles.input}
              placeholder={texts.fields[0].placeholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className={styles.fieldGroup}>
            <label htmlFor="author" className={styles.label}>
              {texts.fields[1].label}
            </label>
            <input
              type="text"
              id="author"
              className={styles.input}
              placeholder={texts.fields[1].placeholder}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>
          <div className={styles.fieldGroup}>
            <label htmlFor="year" className={styles.label}>
              {texts.fields[2].label}
            </label>
            <select
              id="year"
              name="year"
              className={styles.input}
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">{texts.fields[2].placeholder}</option>
              {generateYears().map((yearOption) => (
                <option key={yearOption} value={yearOption}>
                  {yearOption}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className={styles.buttonGroup}>
          <button
            type="submit"
            className={cn(styles.btn, styles.primaryButton)}
          >
            {texts.primaryButton}
          </button>
          <button
            type="button"
            className={cn(styles.btn, styles.secondaryButton)}
            onClick={addRandomFilm}
          >
            {texts.secondaryButton}
          </button>
          <button
            type="button"
            className={cn(styles.btn, styles.apiButton)}
            onClick={addFilmFromApi}
          >
            {isLoading ? (
              <>
                <Icon icon={FaSpinner} className={styles.spinner} size={18} />
                {texts.loading}
              </>
            ) : (
              <>{texts.apiButton}</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
