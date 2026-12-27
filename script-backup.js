
const movies = [
  {
    id: 1,
    title: "Big Buck Bunny",
    category: "Animation",
    year: 2008,
    emoji: "🐰",
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500",
    description: "A funny animated adventure about a giant rabbit.",
    video: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.720p.vp9.webm",
    credit: "Blender Foundation - Creative Commons Attribution 3.0"
  },
  {
    id: 2,
    title: "Sintel",
    category: "Adventure",
    year: 2010,
    emoji: "🐉",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500",
    description: "A fantasy adventure about a girl searching for a dragon.",
    video: "https://download.blender.org/durian/movies/sintel-1024-surround.mp4",
    credit: "Sintel - Blender Foundation - CC BY 3.0"
  },
  {
    id: 3,
    title: "Elephants Dream",
    category: "Animation",
    year: 2006,
    emoji: "🐘",
    poster: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
    description: "An animated journey through a mysterious machine.",
    video: "",
    credit: "Blender Foundation"
  },
  {
    id: 4,
    title: "Adventure World",
    category: "Adventure",
    year: 2026,
    emoji: "🌍",
    poster: "",
    description: "An exciting adventure awaits!",
    video: "",
    credit: ""
  },
  {
    id: 5,
    title: "Funny Friends",
    category: "Animation",
    year: 2026,
    emoji: "😂",
    poster: "",
    description: "A collection of funny animated adventures.",
    video: "",
    credit: ""
  },
  {
    id: 6,
    title: "Space Journey",
    category: "Adventure",
    year: 2026,
    emoji: "🚀",
    poster: "",
    description: "Explore the universe in this upcoming adventure.",
    video: "",
    credit: ""
  }
];

// Load saved favourites
let favourites = [];

try {
  const saved = JSON.parse(
    localStorage.getItem("movieflix-favourites") || "[]"
  );

  if (Array.isArray(saved)) {
    favourites = saved.filter(id =>
      movies.some(movie => movie.id === id)
    );
  }
} catch {
  favourites = [];
}

let currentCategory = "All";

const search = document.getElementById("search");

// Create movie cards
function createCard(movie) {
  const card = document.createElement("div");
  card.className = "movie-card";

  const poster = document.createElement("div");
  poster.className = "movie-poster";

  if (movie.poster) {
    const img = document.createElement("img");
    img.src = movie.poster;
    img.alt = movie.title + " artwork";

    img.onerror = () => {
      img.remove();
      poster.textContent = movie.emoji;
    };

    poster.appendChild(img);
  } else {
    poster.textContent = movie.emoji;
  }

  const info = document.createElement("div");
  info.className = "movie-info";

  const title = document.createElement("h3");
  title.textContent = movie.title;

  const details = document.createElement("p");
  details.textContent =
    movie.category + " • " + movie.year;

  const watch = document.createElement("button");
  watch.textContent = movie.video
    ? "▶ Watch Now"
    : "Coming Soon";

  watch.disabled = !movie.video;

  watch.addEventListener("click", () => {
    openPlayer(movie);
  });

  const fav = document.createElement("button");
  fav.textContent = favourites.includes(movie.id)
    ? "❤️ My List"
    : "♡ Add to List";

  fav.addEventListener("click", () => {
    toggleFavourite(movie.id);
  });

  info.append(title, details, watch, fav);
  card.append(poster, info);

  return card;
}

// Display a movie collection
function renderMovies(list, elementId) {
  const container = document.getElementById(elementId);

  container.replaceChildren();

  if (list.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No movies found.";
    container.appendChild(message);
    return;
  }

  list.forEach(movie => {
    container.appendChild(createCard(movie));
  });
}

// Display all collections
function displayMovies() {
  const query = search.value.trim().toLowerCase();

  const filtered = movies.filter(movie => {
    const matchesName =
      movie.title.toLowerCase().includes(query);

    const matchesCategory =
      currentCategory === "All" ||
      movie.category === currentCategory;

    return matchesName && matchesCategory;
  });

  renderMovies(filtered, "movie-list");

  renderMovies(
    movies.filter(movie => movie.id <= 2),
    "featured-list"
  );

  renderMovies(
    movies.filter(movie =>
      movie.category === "Animation"
    ),
    "animation-list"
  );

  renderMovies(
    movies.filter(movie =>
      favourites.includes(movie.id)
    ),
    "favourite-list"
  );
}

// Category filters
function filterMovies(category) {
  currentCategory = category;
  displayMovies();

  document.getElementById("movies").scrollIntoView({
    behavior: "smooth"
  });
}

// Add or remove favourites
function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter(item => item !== id);
  } else {
    favourites.push(id);
  }

  localStorage.setItem(
    "movieflix-favourites",
    JSON.stringify(favourites)
  );

  displayMovies();
}

// Open movie watching page
function openPlayer(movie) {
  const player = document.getElementById("video-player");

  document.getElementById("watch-title").textContent =
    movie.title;

  document.getElementById("watch-description").textContent =
    movie.description;

  document.getElementById("watch-credit").textContent =
    movie.credit;

  player.src = movie.video;

  document.querySelector(".navbar").hidden = true;
  document.querySelector(".hero").hidden = true;
  document.querySelector("main").hidden = true;
  document.querySelector("footer").hidden = true;

  document.getElementById("watch-page").hidden = false;

  window.scrollTo(0, 0);

  player.play().catch(() => {
    // User can press Play manually.
  });
}

// Close movie watching page
function closePlayer() {
  const player = document.getElementById("video-player");

  player.pause();
  player.removeAttribute("src");
  player.load();

  document.getElementById("watch-page").hidden = true;

  document.querySelector(".navbar").hidden = false;
  document.querySelector(".hero").hidden = false;
  document.querySelector("main").hidden = false;
  document.querySelector("footer").hidden = false;

  window.scrollTo(0, 0);
}

// Explore featured movies
function showFeatured() {
  search.value = "";
  currentCategory = "All";

  displayMovies();

  document.getElementById("movies").scrollIntoView({
    behavior: "smooth"
  });
}

// Search movies
search.addEventListener("input", () => {
  currentCategory = "All";
  displayMovies();
});

// Start MovieFlix
displayMovies();
