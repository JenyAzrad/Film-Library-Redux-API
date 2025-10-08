const express = require("express");
const cors = require("cors");
const films = require("./data/films.json");

const app = express();
const PORT = 4001;

app.use(cors());

app.get("/", (req, res) => {
  res.send("Welcome to the Films API!");
});

app.get("/films", (req, res) => {
  const randomFilm = films[Math.floor(Math.random() * films.length)];
  res.json(randomFilm);
});

app.get("/random-films-delay", (req, res) => {
  setTimeout(() => {
    const randomFilm = films[Math.floor(Math.random() * films.length)];
    res.json(randomFilm);
  }, 1500);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
