import { Provider } from "react-redux";
import { store } from "./store";
import styles from "./App.module.scss";
import FilmForm from "./components/film-form/film-form";
import FilmList from "./components/film-list/film-list";
import FilmFilters from "./components/film-filters/film-filters";
import Error from "./components/error/error";
import { ToastContainer } from "react-toastify";
import texts from "./app.text.json";

function App() {
  return (
    <Provider store={store}>
      <div className={styles.app}>
        <header className={styles.appHeader}>
          <h1 className={styles.appTitle}>{texts.title}</h1>
          <h3 className={styles.appSubtitle}>{texts.subtitle}</h3>
        </header>
        <main className={styles.appMain}>
          <div className={styles.formSection}>
            <FilmForm />
          </div>
          <div className={styles.filtersSection}>
            <FilmFilters />
          </div>
          <div className={styles.listSection}>
            <FilmList />
          </div>
        </main>
        <footer className={styles.appFooter}>
          <p className={styles.appFooterText}>{texts.footer}</p>
        </footer>
        <div className={styles.errorSection}>
          <Error />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </div>
      </div>
    </Provider>
  );
}

export default App;
