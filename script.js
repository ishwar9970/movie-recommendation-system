const movies = [
  {
    "id": "M001",
    "title": "The Shawshank Redemption",
    "genre": "Drama",
    "year": 1994,
    "rating": 9.3,
    "language": "English"
  },
  {
    "id": "M002",
    "title": "The Godfather",
    "genre": "Crime",
    "year": 1972,
    "rating": 9.2,
    "language": "English"
  },
  {
    "id": "M003",
    "title": "The Dark Knight",
    "genre": "Action",
    "year": 2008,
    "rating": 9.0,
    "language": "English"
  },
  {
    "id": "M004",
    "title": "12 Angry Men",
    "genre": "Drama",
    "year": 1957,
    "rating": 9.0,
    "language": "English"
  },
  {
    "id": "M005",
    "title": "Schindler's List",
    "genre": "Drama",
    "year": 1993,
    "rating": 9.0,
    "language": "English"
  },
  {
    "id": "M006",
    "title": "The Lord of the Rings: The Return of the King",
    "genre": "Fantasy",
    "year": 2003,
    "rating": 9.0,
    "language": "English"
  },
  {
    "id": "M007",
    "title": "Pulp Fiction",
    "genre": "Crime",
    "year": 1994,
    "rating": 8.9,
    "language": "English"
  },
  {
    "id": "M008",
    "title": "The Good the Bad and the Ugly",
    "genre": "Western",
    "year": 1966,
    "rating": 8.8,
    "language": "Italian"
  },
  {
    "id": "M009",
    "title": "Forrest Gump",
    "genre": "Drama",
    "year": 1994,
    "rating": 8.8,
    "language": "English"
  },
  {
    "id": "M010",
    "title": "Inception",
    "genre": "Science Fiction",
    "year": 2010,
    "rating": 8.8,
    "language": "English"
  },
  {
    "id": "M011",
    "title": "The Matrix",
    "genre": "Science Fiction",
    "year": 1999,
    "rating": 8.7,
    "language": "English"
  },
  {
    "id": "M012",
    "title": "Goodfellas",
    "genre": "Crime",
    "year": 1990,
    "rating": 8.7,
    "language": "English"
  },
  {
    "id": "M013",
    "title": "Seven Samurai",
    "genre": "Action",
    "year": 1954,
    "rating": 8.6,
    "language": "Japanese"
  },
  {
    "id": "M014",
    "title": "City of God",
    "genre": "Crime",
    "year": 2002,
    "rating": 8.6,
    "language": "Portuguese"
  },
  {
    "id": "M015",
    "title": "Spirited Away",
    "genre": "Animation",
    "year": 2001,
    "rating": 8.6,
    "language": "Japanese"
  },
  {
    "id": "M016",
    "title": "Parasite",
    "genre": "Thriller",
    "year": 2019,
    "rating": 8.5,
    "language": "Korean"
  },
  {
    "id": "M017",
    "title": "The Green Mile",
    "genre": "Drama",
    "year": 1999,
    "rating": 8.6,
    "language": "English"
  },
  {
    "id": "M018",
    "title": "Interstellar",
    "genre": "Science Fiction",
    "year": 2014,
    "rating": 8.7,
    "language": "English"
  },
  {
    "id": "M019",
    "title": "The Lion King",
    "genre": "Animation",
    "year": 1994,
    "rating": 8.5,
    "language": "English"
  },
  {
    "id": "M020",
    "title": "Gladiator",
    "genre": "Action",
    "year": 2000,
    "rating": 8.5,
    "language": "English"
  },
  {
    "id": "M021",
    "title": "The Departed",
    "genre": "Crime",
    "year": 2006,
    "rating": 8.5,
    "language": "English"
  },
  {
    "id": "M022",
    "title": "Back to the Future",
    "genre": "Science Fiction",
    "year": 1985,
    "rating": 8.5,
    "language": "English"
  },
  {
    "id": "M023",
    "title": "Whiplash",
    "genre": "Drama",
    "year": 2014,
    "rating": 8.5,
    "language": "English"
  },
  {
    "id": "M024",
    "title": "The Prestige",
    "genre": "Thriller",
    "year": 2006,
    "rating": 8.5,
    "language": "English"
  },
  {
    "id": "M025",
    "title": "The Grand Budapest Hotel",
    "genre": "Comedy",
    "year": 2014,
    "rating": 8.1,
    "language": "English"
  },
  {
    "id": "M026",
    "title": "Amelie",
    "genre": "Comedy",
    "year": 2001,
    "rating": 8.3,
    "language": "French"
  },
  {
    "id": "M027",
    "title": "Coco",
    "genre": "Animation",
    "year": 2017,
    "rating": 8.4,
    "language": "Spanish"
  },
  {
    "id": "M028",
    "title": "Howl's Moving Castle",
    "genre": "Fantasy",
    "year": 2004,
    "rating": 8.2,
    "language": "Japanese"
  },
  {
    "id": "M029",
    "title": "The Intouchables",
    "genre": "Comedy",
    "year": 2011,
    "rating": 8.5,
    "language": "French"
  },
  {
    "id": "M030",
    "title": "Your Name",
    "genre": "Animation",
    "year": 2016,
    "rating": 8.4,
    "language": "Japanese"
  }
];
const INITIAL_WATCHED = ["M001", "M012", "M013", "M026"];
const STORAGE_KEY = "movieRecommendationWatchedIds";

let watchedIds = loadWatchedIds();
let currentRecommendationId = null;

const genreSelect = document.getElementById("genreSelect");
const recommendationBox = document.getElementById("recommendation");
const movieGrid = document.getElementById("movieGrid");
const watchlistBox = document.getElementById("watchlist");

function loadWatchedIds() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return new Set(saved === null ? INITIAL_WATCHED : JSON.parse(saved));
  } catch (error) {
    return new Set(INITIAL_WATCHED);
  }
}

function saveWatchedIds() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...watchedIds].sort()));
}

function movieDetails(movie) {
  return `${movie.year} · ${movie.genre} · Rating: ${movie.rating.toFixed(1)}/10 · ${movie.language}`;
}

function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const title = document.createElement("p");
  title.className = "movie-title";
  title.textContent = movie.title;

  const meta = document.createElement("p");
  meta.className = "movie-meta";
  meta.textContent = movieDetails(movie);

  const button = document.createElement("button");
  button.className = watchedIds.has(movie.id) ? "secondary" : "primary";
  button.textContent = watchedIds.has(movie.id) ? "Already watched" : "Mark as watched";
  button.disabled = watchedIds.has(movie.id);
  button.addEventListener("click", () => markAsWatched(movie.id));

  card.append(title, meta, button);
  return card;
}

function renderMovies() {
  movieGrid.replaceChildren();
  document.getElementById("movieCount").textContent = `${movies.length} movies`;

  movies.forEach(movie => movieGrid.appendChild(createMovieCard(movie)));

  watchlistBox.replaceChildren();
  const watchedMovies = movies.filter(movie => watchedIds.has(movie.id));
  if (watchedMovies.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "Your watchlist is empty.";
    watchlistBox.appendChild(message);
  } else {
    watchedMovies.forEach(movie => watchlistBox.appendChild(createMovieCard(movie)));
  }
}

function markAsWatched(id) {
  watchedIds.add(id);
  saveWatchedIds();
  renderMovies();

  if (currentRecommendationId === id) {
    const movie = movies.find(item => item.id === id);
    recommendationBox.innerHTML = "";
    const title = document.createElement("p");
    title.className = "movie-title";
    title.textContent = movie.title;
    const meta = document.createElement("p");
    meta.className = "movie-meta";
    meta.textContent = movieDetails(movie);
    const note = document.createElement("p");
    note.textContent = "Saved to your watchlist.";
    recommendationBox.append(title, meta, note);
  }
}

function recommendMovie() {
  const selectedGenre = genreSelect.value;
  const candidates = movies.filter(movie =>
    !watchedIds.has(movie.id) &&
    (selectedGenre === "all" || movie.genre === selectedGenre)
  );

  currentRecommendationId = null;
  recommendationBox.replaceChildren();

  if (candidates.length === 0) {
    recommendationBox.className = "recommendation empty";
    recommendationBox.textContent = selectedGenre === "all"
      ? "You have watched every movie in the collection."
      : `No unwatched ${selectedGenre} movies are available.`;
    return;
  }

  const movie = candidates[Math.floor(Math.random() * candidates.length)];
  currentRecommendationId = movie.id;
  recommendationBox.className = "recommendation";

  const title = document.createElement("p");
  title.className = "movie-title";
  title.textContent = movie.title;

  const meta = document.createElement("p");
  meta.className = "movie-meta";
  meta.textContent = movieDetails(movie);

  const button = document.createElement("button");
  button.className = "primary";
  button.textContent = "Mark as watched";
  button.addEventListener("click", () => markAsWatched(movie.id));

  recommendationBox.append(title, meta, button);
}

function clearWatchlist() {
  if (!watchedIds.size) {
    alert("Your watchlist is already empty.");
    return;
  }
  if (confirm("Clear all watched movies from your watchlist?")) {
    watchedIds.clear();
    saveWatchedIds();
    currentRecommendationId = null;
    recommendationBox.className = "recommendation empty";
    recommendationBox.textContent = "Your movie recommendation will appear here.";
    renderMovies();
  }
}

[...new Set(movies.map(movie => movie.genre))].sort().forEach(genre => {
  const option = document.createElement("option");
  option.value = genre;
  option.textContent = genre;
  genreSelect.appendChild(option);
});

document.getElementById("recommendBtn").addEventListener("click", recommendMovie);
document.getElementById("clearBtn").addEventListener("click", clearWatchlist);
renderMovies();
