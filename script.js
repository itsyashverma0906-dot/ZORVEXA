```javascript
const movies = [
  {
    id: 1,
    title: "Big Buck Bunny",
    category: "Animation",
    year: 2008,
    isPremium: false,
    emoji: "🐰",
    poster: "https://images.unsplash.com/photo-1535241749838-299277b6305f?w=500",
    video: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.720p.vp9.webm",
    credit: "Blender Foundation - Creative Commons Attribution 3.0",
    description: "A funny animated adventure about a giant rabbit."
  },
  {
    id: 2,
    title: "Sintel",
    category: "Adventure",
    year: 2010,
    isPremium: false,
    emoji: "🐉",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500",
    video: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f1/Sintel_movie_4K.webm/Sintel_movie_4K.webm.720p.vp9.webm",
    credit: "Sintel - Blender Foundation - CC BY 3.0",
    description: "A fantasy adventure about a girl searching for a dragon."
  },
  {
    id: 3,
    title: "Elephants Dream",
    category: "Animation",
    year: 2006,
    isPremium: false,
    emoji: "🐘",
    poster: "https://images.unsplash.com/photo-1511497584788-876760111969?w=500",
    description: "An animated journey through a mysterious machine.",
    video: "https://download.blender.org/ED/elephantsdream-720-h264-st-aac.mov",
    credit: "Blender Foundation"
  },
  {
    id: 4,
    title: "Tears of Steel",
    category: "Sci-Fi",
    year: 2012,
    isPremium: false,
    emoji: "🤖",
    poster: "./posters/tears-of-steel.jpg",
    video: "./videos/Tears_of_Steel_1080p.webm",
    description: "A science-fiction adventure featuring robots and visual effects."
  },
  {
    id: 5,
    title: "Spring",
    category: "Animation",
    year: 2019,
    isPremium: false,
    emoji: "🌸",
    poster: "./posters/spring.jpg",
    description: "A shepherd girl and her dog encounter ancient mountain spirits.",
    video: "./videos/Spring - Blender Open Movie.mp4",
    credit: "Blender Foundation — CC BY 4.0"
  },
  {
    id: 6,
    title: "Agent 327: Operation Barbershop",
    category: "Comedy",
    year: 2017,
    isPremium: false,
    emoji: "🕵️",
    poster: "./posters/agent-327.jpg",
    description: "A secret agent gets caught in a chaotic barbershop adventure.",
    video: "./videos/Agent 327_ Operation Barbershop.mp4",
    credit: "Blender Studio — CC BY-ND"
  },
  {
    id: 7,
    title: "3 Idiots",
    category: "Bollywood",
    genre: "Comedy",
    year: 2009,
    isPremium: true,
    emoji: "🎓",
    poster: "./posters/3-idiots.jpg",
    description: "A comedy-drama about friendship and college life.",
    trailerId: "xvszmNXdM4w",
    watchUrl: "https://www.airtelxstream.in/movies/3-idiots/HOTSTAR_DTH_MOVIE_1271726988",
    credit: "Movie listing"
  },
  {
    id: 8,
    title: "Dangal",
    category: "Bollywood",
    genre: "Action",
    year: 2016,
    isPremium: true,
    emoji: "🏆",
    poster: "./posters/dangal.webp",
    description: "A sports drama about wrestling and determination.",
    trailerId: "x_7YlGv9u1g",
    watchUrl: "https://www.netflix.com/in/title/80166185",
    credit: "Movie listing"
  },
  {
    id: 9,
    title: "Taare Zameen Par",
    category: "Bollywood",
    genre: "Drama",
    year: 2007,
    isPremium: true,
    emoji: "🎨",
    poster: "./posters/taare-zameen-par.webp",
    description: "A heartwarming story about a young boy.",
    watchUrl: "https://www.netflix.com/in/title/70084787",
    credit: "Movie listing"
  },
  {
    id: 10,
    title: "Animal",
    category: "Bollywood",
    year: 2023,
    isPremium: true,
    emoji: "🐺",
    poster: "./posters/animal.jpg",
    description: "A powerful action crime drama starring Ranbir Kapoor.",
    trailerId: "8FkLRUJj-o0",
    watchUrl: "https://www.netflix.com/in/title/81436990",
    credit: "Movie listing"
  },
  {
    id: 11,
    title: "Kantara",
    category: "Indian",
    year: 2022,
    isPremium: true,
    emoji: "🔥",
    poster: "./posters/kantara.jpg",
    description: "A mystery action drama rooted in traditional folklore.",
    trailerId: "8mrVmf239GU",
    watchUrl: "https://www.netflix.com/in/title/81656709",
    credit: "Movie listing"
  },
  {
    id: 12,
    title: "Avengers: Endgame",
    category: "Hollywood",
    year: 2019,
    isPremium: true,
    emoji: "🦸",
    poster: "./posters/avengers-endgame.jpg",
    description: "The Avengers unite for their final battle against Thanos.",
    trailerId: "TcMBFSGVi1c",
    watchUrl: "https://www.airtelxstream.in/movies/avengers-endgame/HOTSTAR_DTH_MOVIE_621184",
    credit: "Marvel Studios"
  },
  {
    id: 13,
    title: "Dhurandhar: The Revenge",
    category: "Bollywood",
    year: 2026,
    isPremium: true,
    emoji: "🔥",
    poster: "./posters/dhurandhar-2.jpg",
    description: "The sequel to the action thriller Dhurandhar.",
    trailerId: "NHk7scrb_9I",
    watchUrl: "https://www.justwatch.com/in/movie/dhurandhar-the-revenge",
    credit: "Movie listing"
  },
  {
    id: 14,
    title: "Journey to the West: Conquering the Demons",
    category: "International",
    year: 2013,
    isPremium: true,
    emoji: "🐒",
    poster: "./posters/journey-to-the-west.jpg",
    description: "A fantasy adventure inspired by the legendary Monkey King tale.",
    watchUrl: "https://www.justwatch.com/in/movie/journey-to-the-west-conquering-the-demons",
    credit: "Movie listing"
  },
  {
    id: 15,
    title: "Chandu Champion",
    category: "Bollywood",
    year: 2024,
    isPremium: true,
    emoji: "🏅",
    poster: "./posters/chandu-champion.jpg",
    description: "A sports biographical drama starring Kartik Aaryan.",
    trailerId: "IHQQK_Wn5DM",
    watchUrl: "https://www.justwatch.com/in/movie/chandu-champion",
    credit: "Movie listing"
  },
  {
    id: 16,
    title: "The Monkey King",
    category: "International",
    year: 2014,
    isPremium: true,
    emoji: "🐵",
    poster: "./posters/monkey-king.webp",
    description: "A fantasy adventure starring Donnie Yen.",
    watchUrl: "https://www.justwatch.com/in/movie/the-monkey-king",
    credit: "Movie listing"
  },
  {
    id: 17,
    title: "Caminandes: Llamigos",
    category: "Animation",
    genre: "Comedy",
    year: 2016,
    isPremium: false,
    emoji: "🦙",
    poster: "./posters/caminandes.webp",
    description: "Koro the llama and Oti the penguin compete for the last tasty berry.",
    video: "https://video.blender.org/static/webseed/23f3ef79-15dc-44c5-aa45-cf92e78a4509-720.mp4",
    credit: "Blender Foundation"
  },
  {
    id: 18,
    title: "KING",
    category: "Bollywood",
    genre: "Action",
    year: 2026,
    isPremium: true,
    emoji: "👑",
    poster: "./posters/king.jpg",
    description: "An action thriller starring Shah Rukh Khan, directed by Siddharth Anand.",
    trailerId: "Q8GhNKatgD8",
    credit: "Red Chillies Entertainment"
  },
  {
    id: 19,
    title: "The Conjuring",
    category: "Hollywood",
    genre: "Horror",
    year: 2013,
    isPremium: true,
    emoji: "👻",
    poster: "./posters/the-conjuring.webp",
    description: "A family experiences terrifying supernatural events.",
    trailerId: "k10ETZ41q5o",
    watchUrl: "https://www.netflix.com/in/title/70251894",
    credit: "Warner Bros."
  }
];
```
```

// Safe local storage reader
function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

// Saved data
let favourites = readStorage("ZORVEXA-favourites", []);
let watchlist = readStorage("ZORVEXA-watchlist", []);
let movieRatings = readStorage("ZORVEXA-ratings", {});
let currentCategory = "All";

if (!Array.isArray(favourites)) favourites = [];
if (!Array.isArray(watchlist)) watchlist = [];

favourites = favourites.filter(id =>
  movies.some(movie => movie.id === id)
);

watchlist = watchlist.filter(id =>
  movies.some(movie => movie.id === id)
);

const search = document.getElementById("search");

let omdbSearchToken = 0;
let detailsRequestToken = 0;

// Get movie poster from OMDb only when needed
function getOmdbPoster(movie) {
  if (!movie._posterPromise) {
    movie._posterPromise = fetch(
      "/.netlify/functions/search-movies?q=" +
      encodeURIComponent(movie.title)
    )
      .then(response => {
        if (!response.ok) throw new Error("Poster request failed");
        return response.json();
      })
      .then(data => {
        if (data.Response !== "True" || !Array.isArray(data.Search)) {
          return "";
        }

        const normalize = text =>
          String(text).toLowerCase().replace(/[^a-z0-9]/g, "");

        const match = data.Search.find(item =>
          normalize(item.Title) === normalize(movie.title)
        );

        if (match && match.Poster && match.Poster !== "N/A") {
          movie.poster = match.Poster;
          return match.Poster;
        }

        return "";
      })
      .catch(error => {
        console.warn("Poster unavailable:", movie.title, error);
        return "";
      });
  }

  return movie._posterPromise;
}

// Movie trailer player

function openTrailer(movie) {
  if (!movie.trailerId) {
    alert("Trailer is not available yet.");
    return;
  }

  // KING trailer directly YouTube par open hoga
 

  const overlay = document.createElement("div");

  overlay.style.cssText = `
    position:fixed;
    inset:0;
    background:rgba(0,0,0,.95);
    z-index:99999;
    display:flex;
    align-items:center;
    justify-content:center;
    padding:20px;
  `;

  const container = document.createElement("div");
  container.style.width = "100%";
  container.style.maxWidth = "900px";

  const close = document.createElement("button");
  close.textContent = "✖ Close Trailer";
  close.style.display = "block";
  close.style.margin = "0 0 12px auto";

  const iframe = document.createElement("iframe");
  iframe.src =
    "https://www.youtube-nocookie.com/embed/" +
    encodeURIComponent(movie.trailerId) +
    "?autoplay=1";

  iframe.style.cssText = `
    width:100%;
    aspect-ratio:16/9;
    border:0;
  `;

  iframe.allow = "autoplay; encrypted-media; picture-in-picture";
  iframe.allowFullscreen = true;
  iframe.title = movie.title + " trailer";

  close.onclick = () => overlay.remove();

  overlay.onclick = event => {
    if (event.target === overlay) overlay.remove();
  };

  container.append(close, iframe);
  overlay.appendChild(container);
  document.body.appendChild(overlay);
}

// Create movie card
function createCard(movie) {
  const card = document.createElement("div");
  card.className = "movie-card";

  const poster = document.createElement("div");
  poster.className = "movie-poster";

  const img = document.createElement("img");
  img.alt = movie.title + " poster";
  img.loading = "lazy";
  img.decoding = "async";
  img.hidden = true;

  const fallback = document.createElement("span");
  fallback.textContent = movie.emoji || "🎬";
  fallback.style.fontSize = "65px";

  poster.append(img, fallback);

  let posterFallbackTried = false;

  function showFallback() {
    img.hidden = true;
    fallback.hidden = false;
  }

  function loadImage(url) {
    if (!url) {
      showFallback();
      return;
    }

    img.hidden = false;
    fallback.hidden = true;
    img.src = url;
  }

  img.onload = () => {
    img.hidden = false;
    fallback.hidden = true;
  };

  img.onerror = async () => {
    img.hidden = true;
    fallback.hidden = false;

    if (posterFallbackTried) return;

    posterFallbackTried = true;

    const foundPoster = await getOmdbPoster(movie);

    if (foundPoster) {
      loadImage(foundPoster);
    }
  };

  if (movie.poster) {
    loadImage(movie.poster);
  } else {
    posterFallbackTried = true;

    getOmdbPoster(movie).then(foundPoster => {
      if (foundPoster) loadImage(foundPoster);
    });
  }

  poster.style.cursor = "pointer";
  poster.addEventListener("click", () => openDetails(movie));

  const info = document.createElement("div");
  info.className = "movie-info";

  const title = document.createElement("h3");
  title.textContent = movie.title;
  title.style.cursor = "pointer";
  title.addEventListener("click", () => openDetails(movie));

  const details = document.createElement("p");
  details.textContent = movie.category + " • " + movie.year;
// FREE / PREMIUM badge
const planBadge = document.createElement("span");

if (movie.isPremium === true) {
  planBadge.textContent = "👑 PREMIUM";
  planBadge.style.background = "#8b5cf6";
} else {
  planBadge.textContent = "🟢 FREE";
  planBadge.style.background = "#15803d";
}

planBadge.style.color = "white";
planBadge.style.padding = "5px 10px";
planBadge.style.borderRadius = "8px";
planBadge.style.display = "inline-block";
planBadge.style.margin = "8px 0";
planBadge.style.fontSize = "12px";
planBadge.style.fontWeight = "bold";
  const buttons = [];

  if (movie.trailerId) {
    const trailerButton = document.createElement("button");
    trailerButton.textContent = "▶ Watch Trailer";
    trailerButton.onclick = () => openTrailer(movie);
    buttons.push(trailerButton);
  }

  if (movie.video || (movie.videoType === "youtube" && movie.videoId)) {
    const playButton = document.createElement("button");
    playButton.textContent = "▶ Play Inside ZORVEXA";
    playButton.onclick = () => openPlayer(movie);
    buttons.push(playButton);
  }

  if (buttons.length === 0) {
    const comingSoon = document.createElement("button");
    comingSoon.textContent = "Coming Soon";
    comingSoon.disabled = true;
    buttons.push(comingSoon);
  }

  const detailsButton = document.createElement("button");
  detailsButton.textContent = "ℹ️ Movie Details";
  detailsButton.onclick = () => openDetails(movie);

  const fav = document.createElement("button");

  function updateFavouriteButton() {
    fav.textContent = favourites.includes(movie.id)
      ? "❤️ My List"
      : "♡ Add to List";
  }

  updateFavouriteButton();
  fav.onclick = () => toggleFavourite(movie.id);

  const rating = document.createElement("div");
  rating.className = "movie-rating";

  const ratingText = document.createElement("p");
  ratingText.textContent = "Rate this movie:";
  rating.appendChild(ratingText);

  for (let i = 1; i <= 5; i++) {
    const star = document.createElement("button");
    star.textContent =
      i <= (movieRatings[movie.id] || 0) ? "⭐" : "☆";

    star.onclick = () => {
      movieRatings[movie.id] = i;

      localStorage.setItem(
        "ZORVEXA-ratings",
        JSON.stringify(movieRatings)
      );

      displayMovies();
    };

    rating.appendChild(star);
  }

  const watchlistButton = document.createElement("button");

  function updateWatchlistButton() {
    watchlistButton.textContent = watchlist.includes(movie.id)
      ? "❤️ Remove from Watchlist"
      : "🤍 Add to Watchlist";
  }

  updateWatchlistButton();

  watchlistButton.onclick = () => {
    if (watchlist.includes(movie.id)) {
      watchlist = watchlist.filter(id => id !== movie.id);
    } else {
      watchlist.push(movie.id);
    }

    localStorage.setItem(
      "ZORVEXA-watchlist",
      JSON.stringify(watchlist)
    );

    displayMovies();
  };
info.append(
  title,
  details,
  planBadge,
  detailsButton,
  ...buttons,
  fav,
  rating,
  watchlistButton
);

  card.append(poster, info);

  return card;
}

// Render movie collection
function renderMovies(list, elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  container.replaceChildren();

  if (!list.length) {
    const message = document.createElement("p");
    message.textContent = "No movies found.";
    container.appendChild(message);
    return;
  }

  list.forEach(movie => {
    container.appendChild(createCard(movie));
  });
}

// Continue watching collection
function displayContinueWatching() {
  const section = document.getElementById("continue-watching-section");
  const container = document.getElementById("continue-watching-list");

  if (!section || !container) return;

  const progress = readStorage("ZORVEXA-progress", {});

  const savedMovies = movies.filter(movie =>
    progress[movie.id] &&
    progress[movie.id].currentTime > 0
  );

  section.hidden = savedMovies.length === 0;
  container.replaceChildren();

  savedMovies.forEach(movie => {
    const card = createCard(movie);
    container.appendChild(card);
  });
}

// Display all movie collections
function displayMovies() {
  const query = search ? search.value.trim().toLowerCase() : "";

  const filtered = movies.filter(movie => {
    const matchesName = movie.title.toLowerCase().includes(query);
    const matchesCategory =
      currentCategory === "All" ||
      movie.category === currentCategory;

    return matchesName && matchesCategory;
  });

  renderMovies(filtered, "movie-list");

  renderMovies(
    movies.filter(movie => movie.video),
    "full-movie-list"
  );

  renderMovies(
    movies.filter(movie => movie.id <= 2),
    "featured-list"
  );

  renderMovies(
    movies.filter(movie => movie.category === "Animation"),
    "animation-list"
  );

  renderMovies(
    movies.filter(movie => movie.category === "Bollywood"),
    "bollywood-list"
  );

  renderMovies(
    movies.filter(movie => favourites.includes(movie.id)),
    "favourite-list"
  );

  renderMovies(
    [...movies]
      .sort((a, b) => Number(b.year) - Number(a.year))
      .slice(0, 10),
    "trending-list"
  );

  displayWatchlist();
  displayContinueWatching();
}

// Category filters
function filterMovies(category) {
  currentCategory = category;
  displayMovies();

  document.getElementById("movies").scrollIntoView({
    behavior: "smooth"
  });
}

// Favourite movies
function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter(item => item !== id);
  } else {
    favourites.push(id);
  }

  localStorage.setItem(
    "ZORVEXA-favourites",
    JSON.stringify(favourites)
  );

  displayMovies();
}

// Open movie player
function openPlayer(movie) {
  const player = document.getElementById("video-player");
  const youtubePlayer = document.getElementById("youtube-player");

  player.pause();
  player.removeAttribute("src");
  player.load();

  youtubePlayer.src = "";
  youtubePlayer.hidden = true;
  player.hidden = true;

  document.getElementById("watch-title").textContent = movie.title;
  document.getElementById("watch-description").textContent =
    movie.description || "";
  document.getElementById("watch-credit").textContent =
    movie.credit || "";

  if (movie.videoType === "youtube" && movie.videoId) {
    youtubePlayer.src =
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(movie.videoId) +
      "?autoplay=1";

    youtubePlayer.hidden = false;

  } else if (movie.video) {
    player.hidden = false;

    player.onerror = () => {
      alert("This video could not be loaded. The video link may be unavailable or unsupported.");
    };

    player.ontimeupdate = () => {
      if (!player.duration) return;

      const progress = readStorage("ZORVEXA-progress", {});

      if (player.duration - player.currentTime < 30) {
        delete progress[movie.id];
      } else {
        progress[movie.id] = {
          currentTime: player.currentTime,
          duration: player.duration
        };
      }

      localStorage.setItem(
        "ZORVEXA-progress",
        JSON.stringify(progress)
      );
    };

    player.onloadedmetadata = () => {
      const progress = readStorage("ZORVEXA-progress", {});
      const saved = progress[movie.id];

      if (saved && saved.currentTime < player.duration - 30) {
        player.currentTime = saved.currentTime;
      }
    };

    player.src = movie.video;
    player.load();

    player.play().catch(() => {});
  } else {
    alert("Video is not available yet.");
    return;
  }

  document.querySelector(".navbar").hidden = true;
  document.querySelector(".hero").hidden = true;
  document.querySelector("main").hidden = true;
  document.querySelector("footer").hidden = true;

  document.getElementById("about").hidden = true;
  document.getElementById("watch-page").hidden = false;

  window.scrollTo(0, 0);
}

// Open movie details
async function openDetails(movie) {
  const requestToken = ++detailsRequestToken;

  const detailsPage = document.getElementById("details-page");
  const poster = document.getElementById("details-poster");
  const title = document.getElementById("details-title");
  const year = document.getElementById("details-year");
  const category = document.getElementById("details-category");
  const description = document.getElementById("details-description");

  detailsPage.classList.remove("hidden");
  detailsPage.classList.toggle(
  "horror-details",
  movie.genre === "Horror"
);

  poster.onerror = () => {
    poster.style.display = "none";
  };

  poster.onload = () => {
    poster.style.display = "block";
  };

  poster.style.display = movie.poster ? "block" : "none";
  poster.src = movie.poster || "";
  poster.alt = movie.title + " poster";

  title.textContent = movie.title;
  year.textContent = "Year: " + movie.year;
  category.textContent = "Genre: " + movie.category;
  description.textContent = movie.description || "";

  let extra = document.getElementById("details-extra");

  if (!extra) {
    extra = document.createElement("p");
    extra.id = "details-extra";
    extra.style.whiteSpace = "pre-line";
    description.insertAdjacentElement("afterend", extra);
  }

  extra.textContent = "";

  if (movie.imdbID) {
    description.textContent = "Loading full movie information...";

    try {
      const response = await fetch(
        "/.netlify/functions/search-movies?id=" +
        encodeURIComponent(movie.imdbID)
      );

      if (!response.ok) throw new Error("Movie details request failed");

      const data = await response.json();

      if (requestToken !== detailsRequestToken) return;

      if (data.Response !== "True") {
        throw new Error(data.Error || "Movie details unavailable");
      }

      title.textContent = data.Title || movie.title;
      year.textContent = "Year: " + (data.Year || movie.year);
      category.textContent = "Genre: " + (data.Genre || movie.category);

      if (data.Poster && data.Poster !== "N/A") {
        poster.style.display = "block";
        poster.src = data.Poster;
      } else {
        poster.style.display = movie.poster ? "block" : "none";
        poster.src = movie.poster || "";
      }

      description.textContent =
        data.Plot && data.Plot !== "N/A"
          ? data.Plot
          : "Plot information unavailable.";

      extra.textContent = [
        "Director: " + (data.Director || "Not available"),
        "Actors: " + (data.Actors || "Not available"),
        "Released: " + (data.Released || "Not available"),
        "Runtime: " + (data.Runtime || "Not available"),
        "Rated: " + (data.Rated || "Not available")
      ].join("\n");

    } catch (error) {
      if (requestToken !== detailsRequestToken) return;

      console.error("Movie details error:", error);
      description.textContent = movie.description || "Movie information unavailable.";
    }
  }

  const movieTitle = title.textContent.toLowerCase();

  if (movieTitle === "the batman" && year.textContent.includes("2022")) {
    movie.trailerId = "mqqft2x_Aa4";
  }

  const watchButton = document.getElementById("details-watch");
  watchButton.disabled = false;

  if (movie.video) {
    watchButton.textContent = "▶ Play Inside ZORVEXA";
    watchButton.onclick = () => {
      closeDetails();
      openPlayer(movie);
    };
  } else if (movie.watchUrl) {
    watchButton.textContent = "🌐 Watch on Official Service";
    watchButton.onclick = () => {
      window.open(movie.watchUrl, "_blank", "noopener,noreferrer");
    };
  } else {
    watchButton.textContent = "Coming Soon";
    watchButton.disabled = true;
    watchButton.onclick = null;
  }

  let trailerButton = document.getElementById("details-trailer");

  if (!trailerButton) {
    trailerButton = document.createElement("button");
    trailerButton.id = "details-trailer";
    watchButton.insertAdjacentElement("afterend", trailerButton);
  }

  if (movie.trailerId) {
    trailerButton.hidden = false;
    trailerButton.textContent = "🎬 Watch Trailer";
    trailerButton.onclick = () => {
      closeDetails();
      openTrailer(movie);
    };
  } else {
    trailerButton.hidden = true;
  }

  detailsPage.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// Close details page
function closeDetails() {
  detailsRequestToken++;
  document.getElementById("details-page").classList.add("hidden");
}

// Close watch page
function closePlayer() {
  const player = document.getElementById("video-player");
  const youtubePlayer = document.getElementById("youtube-player");

  player.pause();
  player.removeAttribute("src");
  player.load();

  youtubePlayer.src = "";
  youtubePlayer.hidden = true;

  document.getElementById("watch-page").hidden = true;

  document.querySelector(".navbar").hidden = false;
  document.querySelector(".hero").hidden = false;
  document.querySelector("main").hidden = false;
  document.querySelector("footer").hidden = false;
  document.getElementById("about").hidden = false;

  displayContinueWatching();
  window.scrollTo(0, 0);
}

// Explore featured movies
function showFeatured() {
  if (search) search.value = "";

  currentCategory = "All";
  omdbSearchToken++;

  displayMovies();

  document.getElementById("movies").scrollIntoView({
    behavior: "smooth"
  });
}

// Search OMDb
async function searchOMDb(query) {
  const token = ++omdbSearchToken;

  if (query.length < 2) return;

  try {
    const response = await fetch(
      "/.netlify/functions/search-movies?q=" +
      encodeURIComponent(query)
    );

    if (!response.ok) throw new Error("Movie search failed");

    const data = await response.json();

    if (token !== omdbSearchToken) return;

    if (data.Response !== "True" || !Array.isArray(data.Search)) {
      return;
    }

    const omdbMovies = data.Search.map(movie => ({
      id: "omdb-" + movie.imdbID,
      imdbID: movie.imdbID,
      trailerId: movie.imdbID === "tt0372784"
        ? "FiL1_5DWV7Y"
        : "",
      title: movie.Title,
      category: "Search Results",
      year: movie.Year,
      poster: movie.Poster !== "N/A" ? movie.Poster : "",
      emoji: "🎬",
      description: "Movie information from OMDb."
    }));

    const localResults = movies.filter(movie =>
      movie.title.toLowerCase().includes(query.toLowerCase())
    );

    const results = [
      ...localResults,
      ...omdbMovies.filter(omdbMovie =>
        !localResults.some(localMovie =>
          localMovie.title.toLowerCase() === omdbMovie.title.toLowerCase()
        )
      )
    ];

    renderMovies(results, "movie-list");

    setTimeout(() => {
      if (token !== omdbSearchToken) return;

      const section = document.getElementById("all-movies");

      if (section) {
        const position =
          section.getBoundingClientRect().top + window.scrollY - 100;

        window.scrollTo({
          top: position,
          behavior: "smooth"
        });
      }
    }, 300);

  } catch (error) {
    console.error("OMDb search error:", error);
  }
}

// Search input
if (search) {
  search.addEventListener("input", () => {
    currentCategory = "All";
    displayMovies();

    const query = search.value.trim();

    if (query.length >= 2) {
      searchOMDb(query);
    } else {
      omdbSearchToken++;
    }
  });
}

// Watchlist display
function displayWatchlist() {
  const container = document.getElementById("watchlist-movies");
  if (!container) return;

  container.replaceChildren();

  const savedMovies = movies.filter(movie =>
    watchlist.includes(movie.id)
  );

  if (savedMovies.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Your watchlist is empty. Add some movies! ❤️";
    container.appendChild(message);
    return;
  }

  savedMovies.forEach(movie => {
    container.appendChild(createCard(movie));
  });
}

// Official Anime Channels
const animeChannels = [
  {
    title: "Muse India",
    description: "Official anime episodes and Hindi-dubbed content.",
    url: "https://www.youtube.com/@MuseIndiaChannel"
  },
  {
    title: "Muse Asia",
    description: "Official anime episodes and English subtitles.",
    url: "https://www.youtube.com/@MuseAsia"
  }
];

function displayAnime() {
  const container = document.getElementById("anime-movies");
  if (!container) return;

  container.replaceChildren();

  animeChannels.forEach(anime => {
    const card = document.createElement("div");
    card.className = "movie-card";

    const info = document.createElement("div");
    info.className = "movie-info";

    const heading = document.createElement("h3");
    heading.textContent = "🎌 " + anime.title;

    const description = document.createElement("p");
    description.textContent = anime.description;

    const button = document.createElement("button");
    button.textContent = "▶ Watch Anime";
    button.onclick = () => {
      window.open(anime.url, "_blank", "noopener,noreferrer");
    };

    info.append(heading, description, button);
    card.appendChild(info);
    container.appendChild(card);
  });
}

// Giyu Tomioka videos
const giyuVideos = [
  {
    title: "Giyu Tomioka – Water Hashira",
    description: "Find official Giyu character clips.",
    url: "https://www.youtube.com/results?search_query=Giyu+Tomioka+official+clips"
  },
  {
    title: "Giyu's Water Breathing",
    description: "Find Giyu's Water Breathing scenes.",
    url: "https://www.youtube.com/results?search_query=Giyu+Tomioka+water+breathing"
  },
  {
    title: "Demon Slayer Episodes",
    description: "Find officially available episodes.",
    url: "https://www.youtube.com/results?search_query=Demon+Slayer+official+episodes"
  }
];

function displayGiyuVideos() {
  const scenes = document.getElementById("giyu-scenes");
  const episodes = document.getElementById("giyu-episodes");

  if (!scenes || !episodes) return;

  scenes.replaceChildren();
  episodes.replaceChildren();

  giyuVideos.forEach((video, index) => {
    const card = document.createElement("div");
    card.className = "movie-card";

    const info = document.createElement("div");
    info.className = "movie-info";

    const heading = document.createElement("h3");
    heading.textContent = "🌊 " + video.title;

    const description = document.createElement("p");
    description.textContent = video.description;

    const button = document.createElement("button");
    button.textContent = "▶ Find Videos";
    button.onclick = () => {
      window.open(video.url, "_blank", "noopener,noreferrer");
    };

    info.append(heading, description, button);
    card.appendChild(info);

    if (index < 2) {
      scenes.appendChild(card);
    } else {
      episodes.appendChild(card);
    }
  });
}

// Giyu in-app player
function playGiyuVideo(title, videoId) {
  document.getElementById("giyu-section").classList.add("hidden");
  document.getElementById("giyu-player").classList.remove("hidden");

  document.getElementById("giyu-player-title").textContent = title;

  document.getElementById("giyu-video-frame").src =
    "https://www.youtube.com/embed/" +
    encodeURIComponent(videoId) +
    "?autoplay=1";

  window.scrollTo(0, 0);
}

function closeGiyuPlayer() {
  document.getElementById("giyu-video-frame").src = "";
  document.getElementById("giyu-player").classList.add("hidden");
  document.getElementById("giyu-section").classList.remove("hidden");
}

// Start ZORVEXA
displayMovies();
displayAnime();
displayGiyuVideos();

// ZORVEXA FIREBASE AUTHENTICATION

const firebaseConfig = {
    apiKey: "AIzaSyBBGhc8SmKdIi6jQXCdV23ktvcQT92MCc0",
  authDomain: "zorvexa-54a84.firebaseapp.com",
  projectId: "zorvexa-54a84",
  storageBucket: "zorvexa-54a84.firebasestorage.app",
  messagingSenderId: "1012686558561",
  appId: "1:1012686558561:web:3ff48b8e74b4049fa76120",
  measurementId: "G-T1B8CLC0EN"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

let authMode = "login";

function openAuth(mode) {
  authMode = mode;

  document.getElementById("auth-modal").classList.remove("hidden");

  document.getElementById("auth-title").textContent =
    mode === "signup" ? "Create ZORVEXA Account" : "Login to ZORVEXA";

  document.getElementById("auth-name").hidden = mode !== "signup";

  document.getElementById("auth-submit").textContent =
    mode === "signup" ? "Sign Up" : "Login";

  document.getElementById("auth-message").textContent = "";
}

function closeAuth() {
  document.getElementById("auth-modal").classList.add("hidden");
}

async function submitAuth() {
  const email = document.getElementById("auth-email").value.trim();
  const password = document.getElementById("auth-password").value;
  const name = document.getElementById("auth-name").value.trim();
  const message = document.getElementById("auth-message");

  try {
    if (authMode === "signup") {
      if (!name) {
        message.textContent = "Please enter your name.";
        return;
      }

      const result = await auth.createUserWithEmailAndPassword(email, password);
      await result.user.updateProfile({ displayName: name });
    } else {
      await auth.signInWithEmailAndPassword(email, password);
    }

    message.textContent = "Welcome to ZORVEXA!";
    setTimeout(closeAuth, 1000);

  } catch (error) {
    message.textContent = error.message;
  }
}

async function logoutUser() {
  await auth.signOut();
}
auth.onAuthStateChanged(user => {
  document.getElementById("login-btn").hidden = !!user;
  document.getElementById("signup-btn").hidden = !!user;
  document.getElementById("logout-btn").hidden = !user;

  const profile = document.getElementById("user-profile");
  const photo = document.getElementById("user-photo");
  const email = document.getElementById("user-email");

  profile.hidden = !user;

  if (user) {
    email.textContent = user.email || "";

    if (user.photoURL) {
      photo.src = user.photoURL;
      photo.hidden = false;
    } else {
      photo.hidden = true;
    }
  }
});
// GOOGLE SIGN-IN
const googleProvider = new firebase.auth.GoogleAuthProvider();

async function signInWithGoogle() {
  try {
    const result = await auth.signInWithPopup(googleProvider);
    closeAuth();
  } catch (error) {
    document.getElementById("auth-message").textContent = error.message;
  }
}
// ZORVEXA 3 MONTHS FREE TRIAL

function startFreeTrial() {
  const user = auth.currentUser;

  if (!user) {
    alert("Please login first to start your free trial!");
    openAuth("login");
    return;
  }

  const trialKey = "zorvexa_trial_" + user.uid;
  const existingTrial = localStorage.getItem(trialKey);

  if (existingTrial) {
    const trial = JSON.parse(existingTrial);

    alert("Your free trial has already started!\nExpiry: " +
      new Date(trial.expiry).toDateString());
    return;
  }

  const startDate = new Date();
  const expiryDate = new Date(startDate);
  expiryDate.setMonth(expiryDate.getMonth() + 3);

  const trialData = {
    start: startDate.toISOString(),
    expiry: expiryDate.toISOString(),
    plan: "premium"
  };

  localStorage.setItem(trialKey, JSON.stringify(trialData));

  alert("🎉 Congratulations!\nYour 3 Months FREE Premium Trial has started!");
}
// ZORVEXA PREMIUM PAYMENT DEMO

function checkPremiumStatus(user) {
  if (!user) return;

  const key = "zorvexa_trial_" + user.uid;
  const data = JSON.parse(localStorage.getItem(key));

  if (!data) return;

  const now = new Date();
  const expiry = new Date(data.expiry);

  if (now >= expiry) {
    if (data.paidUntil && now < new Date(data.paidUntil)) {
      return;
    }

    alert("Your 3 Months Free Trial has expired!");

    showDemoPayment();
  }
}

function showDemoPayment() {
  const pay = confirm(
    "ZORVEXA PREMIUM 👑\n\n" +
    "Your free trial has ended.\n" +
    "Membership: ₹49/month\n\n" +
    "Click OK to try demo payment."
  );

  if (pay) {
    completeDemoPayment();
  }
}

function completeDemoPayment() {
  const user = auth.currentUser;
  if (!user) return;

  const key = "zorvexa_trial_" + user.uid;
  const data = JSON.parse(localStorage.getItem(key));

  if (!data) return;

  const paidUntil = new Date();
  paidUntil.setDate(paidUntil.getDate() + 30);

  data.paidUntil = paidUntil.toISOString();

  localStorage.setItem(key, JSON.stringify(data));

  alert("🎉 Demo payment successful!\nPremium unlocked for 30 days.");
}

// Check membership whenever user logs in
auth.onAuthStateChanged(user => {
  checkPremiumStatus(user);
});

// ZORVEXA FREE MOVIE COLLECTION
const freeMovies = [
  {
    id: "bbb",
    title: "Big Buck Bunny",
    year: 2008,
    genre: "Animation",
    emoji: "🐰",
    video: "./videos/big-buck-bunny.mp4",
    description: "A funny animated adventure."
  },
  {
    id: "sintel",
    title: "Sintel",
    year: 2010,
    genre: "Fantasy",
    emoji: "🐉",
    video: "./videos/sintel.mp4",
    description: "An exciting fantasy adventure."
  }
];

function displayFreeMovies() {
  const container = document.getElementById("free-movie-list");
  if (!container) return;

  container.replaceChildren();

  freeMovies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";

    const title = document.createElement("h3");
    title.textContent = movie.emoji + " " + movie.title;

    const details = document.createElement("p");
    details.textContent = movie.genre + " • " + movie.year;

    const button = document.createElement("button");
    button.textContent = "▶ Play Movie";
    button.onclick = () => openPlayer(movie);

    card.append(title, details, button);
    container.appendChild(card);
  });
}

displayFreeMovies();

// TMDB AUTOMATIC MOVIE LOADER
async function loadTMDBMovies() {
  try {
    const response = await fetch("/.netlify/functions/tmdb");

    if (!response.ok) {
      throw new Error("TMDB movies could not load");
    }

    const data = await response.json();

    const tmdbMovies = data.map(movie => ({
      id: "tmdb-" + movie.id,
      title: movie.title,
      category: "Hollywood",
      genre: "Movie",
      year: movie.release_date
        ? Number(movie.release_date.slice(0, 4))
        : "Unknown",
      emoji: "🎬",
      poster: movie.poster_path
        ? "https://image.tmdb.org/t/p/w500" + movie.poster_path
        : "",
      description: movie.overview || "No description available.",
      credit: "TMDB",
      trailerId: movie.trailerId || null,
    }));

    const existingIds = new Set(
      movies.map(movie => String(movie.id))
    );

    tmdbMovies.forEach(movie => {
      if (!existingIds.has(String(movie.id))) {
        movies.push(movie);
      }
    });

    displayMovies();

    console.log("TMDB movies loaded successfully!");

  } catch (error) {
    console.error("TMDB Error:", error);
  }
}

loadTMDBMovies();

async function loadYouTubeMovies() {
  try {
    const response = await fetch("/.netlify/functions/youtube");

    if (!response.ok) {
      throw new Error("YouTube movies could not load.");
    }

    const data = await response.json();

    const youtubeMovies = data.map(movie => ({
      id: "youtube-" + movie.videoId,
      title: movie.title,
      year: "YouTube",
      category: "Bollywood",
      genre: "Movie",
      emoji: "🎬",
      poster: movie.thumbnail,
      description: movie.description,
      videoType: "youtube",
      videoId: movie.videoId,
      credit: "Official YouTube channel: " + movie.channel
    }));

    const container = document.getElementById("youtube-movie-list");

    if (!container) {
      console.error("youtube-movie-list container not found.");
      return;
    }

    container.replaceChildren();

    youtubeMovies.forEach(movie => {
      const card = document.createElement("div");
      card.className = "movie-card";

      const poster = document.createElement("img");
      poster.src = movie.poster;
      poster.alt = movie.title;

      const title = document.createElement("h3");
      title.textContent = movie.title;

      const channel = document.createElement("p");
      channel.textContent = movie.credit;

      const button = document.createElement("button");
      button.textContent = "▶ Watch Movie";
      button.onclick = () => openPlayer(movie);

      card.append(poster, title, channel, button);
      container.appendChild(card);
    });

    console.log("YouTube movies loaded successfully!");

  } catch (error) {
    console.error("YouTube movies error:", error);
  }
}

loadYouTubeMovies();
