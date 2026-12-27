
const movies = [
  {
    id: 1,
    title: "Big Buck Bunny",
    category: "Animation",
    year: 2008,
    emoji: "🐰",
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500",
    video: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.720p.vp9.webm",
     credit: "Blender Foundation - Creative Commons Attribution 3.0" ,
    description: "A funny animated adventure about a giant rabbit.",
    
  },
  {
    id: 2,
    title: "Sintel",
    category: "Adventure",
    year: 2010,
    emoji: "🐉",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500",
    video: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f1/Sintel_movie_4K.webm/Sintel_movie_4K.webm.720p.vp9.webm",
    credit: "Sintel - Blender Foundation - CC BY 3.0",
   description: "A fantasy adventure about a girl searching for a dragon.",
   },
  {
    id: 3,
    title: "Elephants Dream",
    category: "Animation",
    year: 2006,
    emoji: "🐘",
    poster: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
    description: "An animated journey through a mysterious machine.",
    video: "https://download.blender.org/ED/elephantsdream-720-h264-st-aac.mov",
    credit: "Blender Foundation"
  },
  
{
  id: 4,
  title: "Tears of Steel",
  category: "Sci-Fi",
  year: 2012,
  emoji: "🤖",
  poster: "./posters/tears-of-steel.jpg",
  description: "A science-fiction adventure featuring robots and visual effects.",
  video: "https://video.blender.org/static/webseed/8533ea43-4271-4a57-9694-e9d0b35e1aa1-720.mp4",
  credit: "Blender Foundation — CC BY 3.0"
},
{
  id: 5,
  title: "Spring",
  category: "Animation",
  year: 2019,
  emoji: "🌸",
  poster: "./posters/spring.jpg",
  description: "A shepherd girl and her dog encounter ancient mountain spirits.",
 video: "https://video.blender.org/static/webseed/3d95fb3d-c866-42c8-9db1-fe82f48ccb95-720.mp4",
  credit: "Blender Foundation — CC BY 4.0"
},
{
  id: 6,
  title: "Agent 327: Operation Barbershop",
  category: "Comedy",
  year: 2017,
  emoji: "🕵️",
  poster: "./posters/agent-327.jpg",
  description: "A secret agent gets caught in a chaotic barbershop adventure.",
  video: "https://video.blender.org/static/webseed/264ff760-803e-430e-8d81-15648e904183-720.mp4",
  credit: "Blender Studio — CC BY-ND"
  },
  {
    id: 7,
    title: "3 Idiots",
    category: "Bollywood",
    year: 2009,
    emoji: "🎓",
    poster: "./posters/3-idiots.jpg",
    description: "A comedy-drama about friendship and college life.",
    video: "",
   trailerId: "xvszmNXdM4w",
    watchUrl: "https://www.airtelxstream.in/movies/3-idiots/HOTSTAR_DTH_MOVIE_1271726988",
    credit: "Movie listing"
  },
  {
    id: 8,
    title: "Dangal",
    category: "Bollywood",
    year: 2016,
    emoji: "🏆",
   poster: "./posters/dangal.webp",
    description: "A sports drama about wrestling and determination.",
    video: "",
    trailerId: "x_7YlGv9u1g",
    watchUrl: "https://www.netflix.com/in/title/80166185",
    credit: "Movie listing"
  },
  {
    id: 9,
    title: "Taare Zameen Par",
    category: "Bollywood",
    year: 2007,
    emoji: "🎨",
    poster: "./posters/taare-zameen-par.webp",
    description: "A heartwarming story about a young boy.",
    video: "",
    watchUrl: "https://www.netflix.com/in/title/70084787",
    credit: "Movie listing"
  },

  {
    id: 10,
    title: "Animal",
    category: "Bollywood",
    year: 2023,
    emoji: "🐺",
   poster: "./posters/animal.jpg",
    description: "A powerful action crime drama starring Ranbir Kapoor.",
    video: "",
    trailerId: "8FkLRUJj-o0",
    watchUrl: "https://www.netflix.com/in/title/81436990",
    credit: "Movie listing"
  },
  {
    id: 11,
    title: "Kantara",
    category: "Indian",
    year: 2022,
    emoji: "🔥",
    poster: "./posters/kantara.jpg",
    description: "A mystery action drama rooted in traditional folklore.",
    video: "",
    trailerId: "8mrVmf239GU",
    watchUrl: "https://www.netflix.com/in/title/81656709",
    credit: "Movie listing"
  },
  {
    id: 12,
    title: "Avengers: Endgame",
    category: "Hollywood",
    year: 2019,
    emoji: "🦸",
    poster: "./posters/avengers-endgame.jpg",
    description: "The Avengers unite for their final battle against Thanos.",
    video: "",
     trailerId:"TcMBFSGVi1c",
    watchUrl: "https://www.airtelxstream.in/movies/avengers-endgame/HOTSTAR_DTH_MOVIE_621184",
    credit: "Marvel Studios"
  },
  {
    id: 13,
    title: "Dhurandhar: The Revenge",
    category: "Bollywood",
    year: 2026,
    emoji: "🔥",
    poster: "./posters/dhurandhar-2.jpg",
    description: "The sequel to the action thriller Dhurandhar.",
    video: "",
   watchUrl: "https://www.justwatch.com/in/movie/dhurandhar-the-revenge", 
    credit: "Movie listing"
  },
  {
    id: 14,
    title: "Journey to the West: Conquering the Demons",
    category: "International",
    year: 2013,
    emoji: "🐒",
    poster: "./posters/journey-to-the-west.jpg",
    description: "A fantasy adventure inspired by the legendary Monkey King tale.",
    video: "",
    watchUrl: "https://www.justwatch.com/in/movie/journey-to-the-west-conquering-the-demons",
    credit: "Movie listing"
  },
  {
    id: 15,
    title: "Chandu Champion",
    category: "Bollywood",
    year: 2024,
    emoji: "🏅",
    poster: "./posters/chandu-champion.jpg",
    description: "A sports biographical drama starring Kartik Aaryan.",
    video: "",
     trailerId:	"IHQQK_Wn5DM",
    watchUrl: "https://www.justwatch.com/in/movie/chandu-champion",
    credit: "Movie listing"
  },
  {
    id: 16,
    title: "The Monkey King",
    category: "International",
    year: 2014,
    emoji: "🐵",
   poster: "./posters/monkey-king.webp",
    description: "A fantasy adventure starring Donnie Yen.",
    video: "",
    watchUrl: "https://www.justwatch.com/in/movie/the-monkey-king",
    credit: "Movie listing"
  },

{
  id: 17,
  title: "Caminandes: Llamigos",
  category: "Animation",
  year: 2016,
  emoji: "🦙",
  poster: "./posters/caminandes.webp",
  description: "Koro the llama and Oti the penguin compete for the last tasty berry.",
  video: "https://video.blender.org/static/webseed/23f3ef79-15dc-44c5-aa45-cf92e78a4509-720.mp4",
},
];

// Load saved favourites
let favourites = [];

try {
  const saved = JSON.parse(
    localStorage.getItem("ZORVEXA-favourites") || "[]"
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
// Movie Watchlist
let watchlist = [];

try {
  watchlist = JSON.parse(
    localStorage.getItem("ZORVEXA-watchlist") || "[]"
  );
} catch {
  watchlist = [];
}
// Movie ratings
let movieRatings = {};

try {
  movieRatings = JSON.parse(
    localStorage.getItem("ZORVEXA-ratings") || "{}"
  );
} catch {
  movieRatings = {};
}

const search = document.getElementById("search");

// Create movie cards
function openTrailer(movie) {
  if (!movie.trailerId) {
    alert("Trailer is not available yet.");
    return;
  }

  const overlay = document.createElement("div");

  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.95);
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  `;

  const container = document.createElement("div");
  container.style.width = "100%";
  container.style.maxWidth = "900px";

  const close = document.createElement("button");
  close.textContent = "✖ Close Trailer";
  close.style.cssText = `
    display: block;
    margin: 0 0 12px auto;
    padding: 10px 18px;
    background: #087BFF;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  `;

  const iframe = document.createElement("iframe");
  iframe.src =
    "https://www.youtube-nocookie.com/embed/" +
    encodeURIComponent(movie.trailerId) +
    "?autoplay=1";

  iframe.style.cssText = `
    width: 100%;
    aspect-ratio: 16 / 9;
    border: none;
  `;

  iframe.allow =
    "autoplay; encrypted-media; picture-in-picture";

  iframe.allowFullscreen = true;

  close.onclick = () => overlay.remove();
  overlay.onclick = (event) => {
    if (event.target === overlay) overlay.remove();
  };

  container.append(close, iframe);
  overlay.appendChild(container);
  document.body.appendChild(overlay);
}
 
function createCard(movie) {
  const card = document.createElement("div");
  card.className = "movie-card";

  const poster = document.createElement("div");
  poster.className = "movie-poster";

  const img = document.createElement("img");
  img.loading = "lazy";
  img.decoding = "async";
  img.alt = movie.title + " poster";

  poster.appendChild(img);

  img.onerror = () => {
    img.style.display = "none";
    poster.textContent = movie.emoji || "🎬";
  };

  img.onload = () => {
    img.style.display = "block";
    poster.textContent = "";
  };

  if (movie.poster) {
    img.src = movie.poster;
  } else {
    poster.textContent = movie.emoji || "🎬";
  }

  // Automatically find the movie's actual poster
  if (!movie._posterPromise) {
    movie._posterPromise = fetch(
      "/.netlify/functions/search-movies?q=" +
      encodeURIComponent(movie.title)
    )
      .then(response => response.json())
      .then(data => {
        if (
          data.Response !== "True" ||
          !Array.isArray(data.Search)
        ) {
          return "";
        }

        const normalize = text =>
          text.toLowerCase().replace(/[^a-z0-9]/g, "");

        const match = data.Search.find(item =>
          normalize(item.Title) === normalize(movie.title)
        );

        return match &&
          match.Poster &&
          match.Poster !== "N/A"
            ? match.Poster
            : "";
      })
      .catch(() => "");
  }

  movie._posterPromise.then(foundPoster => {
    if (foundPoster) {
      movie.poster = foundPoster;
      img.style.display = "block";
      img.src = foundPoster;
    }
  });

  poster.style.cursor = "pointer";
  poster.addEventListener("click", () => {
    openDetails(movie);
  });

  const info = document.createElement("div");
  info.className = "movie-info";

  const title = document.createElement("h3");
  title.textContent = movie.title;
  title.style.cursor = "pointer";

  title.addEventListener("click", () => {
    openDetails(movie);
  });

  const details = document.createElement("p");
  details.textContent =
    movie.category + " • " + movie.year;

  const watchButtons = [];

  if (movie.trailerId) {
    const trailerButton = document.createElement("button");
    trailerButton.textContent = "▶ Watch Trailer";

    trailerButton.addEventListener("click", () => {
      openTrailer(movie);
    });

    watchButtons.push(trailerButton);
  }

  if (
    movie.video ||
    (movie.videoType === "youtube" && movie.videoId)
  ) {
    const playInside = document.createElement("button");
    playInside.textContent = "▶ Play Inside ZORVEXA";

    playInside.addEventListener("click", () => {
      openPlayer(movie);
    });

    watchButtons.push(playInside);
  }

  if (watchButtons.length === 0) {
    const comingSoon = document.createElement("button");
    comingSoon.textContent = "Coming Soon";
    comingSoon.disabled = true;
    watchButtons.push(comingSoon);
  }

  const fav = document.createElement("button");
  const watchlistButton = document.createElement("button");

  function updateWatchlistButton() {
    watchlistButton.textContent = watchlist.includes(movie.id)
      ? "❤️ Remove from Watchlist"
      : "🤍 Add to Watchlist";
  }

  updateWatchlistButton();

  watchlistButton.addEventListener("click", () => {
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
    displayWatchlist();
  });

  fav.textContent = favourites.includes(movie.id)
    ? "❤️ My List"
    : "♡ Add to List";

  fav.addEventListener("click", () => {
    toggleFavourite(movie.id);
  });

  const detailsButton = document.createElement("button");
  detailsButton.textContent = "ℹ️ Movie Details";

  detailsButton.addEventListener("click", () => {
    openDetails(movie);
  });

  const rating = document.createElement("div");
  rating.className = "movie-rating";

  const ratingText = document.createElement("p");
  ratingText.textContent = "Rate this movie:";

  rating.appendChild(ratingText);

  for (let i = 1; i <= 5; i++) {
    const star = document.createElement("button");

    star.textContent =
      i <= (movieRatings[movie.id] || 0) ? "⭐" : "☆";

    star.addEventListener("click", () => {
      movieRatings[movie.id] = i;

      localStorage.setItem(
        "ZORVEXA-ratings",
        JSON.stringify(movieRatings)
      );

      displayMovies();
    });

    rating.appendChild(star);
  }

  info.append(
    title,
    details,
    detailsButton,
    ...watchButtons,
    fav,
    rating,
    watchlistButton
  );

  card.append(poster, info);

  return card;
}


// Display a movie collection
function renderMovies(list, elementId) {
  const container = document.getElementById(elementId);

  if (!container) {
    console.warn("Section not found:", elementId);
    return;
  }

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
  // Display legally playable full movies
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
  // Display Trending Movies
  renderMovies(
    [...movies]
      .sort((a, b) => Number(b.year) - Number(a.year))
      .slice(0, 10),
    "trending-list"
  );
  displayWatchlist();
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
    "ZORVEXA-favourites",
    JSON.stringify(favourites)
  );

  displayMovies();
}

// Open movie watching page

function openPlayer(movie) {
  const player = document.getElementById("video-player");
  const youtubePlayer = document.getElementById("youtube-player");

  // Save watching progress for MP4 movies
  player.ontimeupdate = () => {
    if (!movie.video || !player.duration) return;

    const progress = JSON.parse(
      localStorage.getItem("ZORVEXA-progress") || "{}"
    );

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

  // Resume from the saved position
  player.onloadedmetadata = () => {
    const progress = JSON.parse(
      localStorage.getItem("ZORVEXA-progress") || "{}"
    );

    const saved = progress[movie.id];

    if (saved && saved.currentTime < saved.duration - 30) {
      player.currentTime = saved.currentTime;
    }
  };

  document.getElementById("watch-title").textContent = movie.title;
  document.getElementById("watch-description").textContent =
    movie.description || "";
  document.getElementById("watch-credit").textContent =
    movie.credit || "";

  // Stop and reset both players
  player.pause();
  player.removeAttribute("src");
  player.load();

  youtubePlayer.src = "";
  youtubePlayer.hidden = true;
  player.hidden = true;

  if (movie.videoType === "youtube" && movie.videoId) {
    youtubePlayer.src =
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(movie.videoId) +
      "?autoplay=1";

    youtubePlayer.hidden = false;

  } else if (movie.video) {
    player.src = movie.video;
    player.hidden = false;

    player.play().catch(() => {
      // User can press Play manually.
    });

    player.onerror = () => {
      alert("This video could not be loaded.");
    };

  } else {
    alert("Video is not available yet.");
    return;
  }

  document.querySelector(".navbar").hidden = true;
  document.querySelector(".hero").hidden = true;
  document.querySelector("main").hidden = true;
  document.querySelector("footer").hidden = true;

  document.getElementById("watch-page").hidden = false;
  window.scrollTo(0, 0);
}

// Open movie details

async function openDetails(movie) {
  const detailsPage = document.getElementById("details-page");
  detailsPage.classList.remove("hidden");

  const poster = document.getElementById("details-poster");
  const title = document.getElementById("details-title");
  const year = document.getElementById("details-year");
  const category = document.getElementById("details-category");
  const description = document.getElementById("details-description");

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

  // Load full information from OMDb
  if (movie.imdbID) {
    description.textContent = "Loading full movie information...";

    try {
      const response = await fetch(
        "/.netlify/functions/search-movies?id=" +
        encodeURIComponent(movie.imdbID)
      );

      if (!response.ok) {
        throw new Error("Movie information request failed");
      }

      const data = await response.json();

      if (data.Response !== "True") {
        throw new Error(data.Error || "Movie details unavailable");
      }

      title.textContent = data.Title || movie.title;

      year.textContent = "Year: " + (data.Year || movie.year);

      category.textContent = "Genre: " +
        (data.Genre || movie.category);

      poster.src =
        data.Poster && data.Poster !== "N/A"
          ? data.Poster
          : movie.poster || "";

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
      console.error("Movie details error:", error);
      description.textContent =
        "Could not load full movie information.";
    }
  }

 
  // Add official Batman trailer automatically
  const movieTitle = (title.textContent || "").toLowerCase();

  if (movieTitle === "the batman" && (year.textContent || "").includes("2022")) {
    movie.trailerId = "mqqft2x_Aa4";
  }

  // Main watch button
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

  // Batman trailer button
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



// Close movie details
function closeDetails() {
  document.getElementById("details-page").classList.add("hidden");
}


// Close movie details
function closeDetails() {
  document.getElementById("details-page").classList.add("hidden");
}


// Close movie watching page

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

let omdbSearchToken = 0;

async function searchOMDb(query) {
  const token = ++omdbSearchToken;

  if (query.length < 2) return;

  try {
    const response = await fetch(
      "/.netlify/functions/search-movies?q=" +
      encodeURIComponent(query)
    );

    if (!response.ok) {
      throw new Error("Movie search failed");
    }

    const data = await response.json();

    if (token !== omdbSearchToken) return;

    if (data.Response === "False" || !data.Search) {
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

    renderMovies(
      [...localResults, ...omdbMovies],
      "movie-list"
    );
    console.log("SEARCH RESULTS LOADED - SCROLLING");

setTimeout(() => {
  const section = document.getElementById("all-movies");

  if (section) {
    const position =
      section.getBoundingClientRect().top + window.scrollY - 100;

    window.scrollTo({
      top: position,
      behavior: "smooth"
    });
  }
}, 500);
  } catch (error) {
    console.error("OMDb search error:", error);
  }
}
// Search movies
search.addEventListener("input", () => {
  currentCategory = "All";
  displayMovies();

  const query = search.value.trim();

  if (query.length >= 2) {
    searchOMDb(query);
  }
});

// Start ZORVEXA
displayMovies();
function displayWatchlist() {
  const container = document.getElementById("watchlist-movies");
  container.innerHTML = "";

  const savedMovies = movies.filter(movie =>
    watchlist.includes(movie.id)
  );

  if (savedMovies.length === 0) {
    container.innerHTML = "<p>Your watchlist is empty. Add some movies! ❤️</p>";
    return;
  }

  savedMovies.forEach(movie => {
    const card = createCard(movie);
    container.appendChild(card);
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

  container.innerHTML = "";

  animeChannels.forEach(anime => {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <div class="movie-info">
        <h3>🎌 ${anime.title}</h3>
        <p>${anime.description}</p>
        <button>▶ Watch Anime</button>
      </div>
    `;

    card.querySelector("button").addEventListener("click", () => {
      window.open(anime.url, "_blank", "noopener,noreferrer");
    });

    container.appendChild(card);
  });
}

// Giyu Tomioka Videos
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

  scenes.innerHTML = "";
  episodes.innerHTML = "";

  giyuVideos.forEach((video, index) => {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <div class="movie-info">
        <h3>🌊 ${video.title}</h3>
        <p>${video.description}</p>
        <button>▶ Find Videos</button>
      </div>
    `;

    card.querySelector("button").addEventListener("click", () => {
      window.open(video.url, "_blank", "noopener,noreferrer");
    });

    if (index < 2) {
      scenes.appendChild(card);
    } else {
      episodes.appendChild(card);
    }
  });
}

// Giyu In-App Player
function playGiyuVideo(title, videoId) {
  document.getElementById("giyu-section").classList.add("hidden");
  document.getElementById("giyu-player").classList.remove("hidden");

  document.getElementById("giyu-player-title").textContent = title;

  document.getElementById("giyu-video-frame").src =
    "https://www.youtube.com/embed/" + videoId + "?autoplay=1";

  window.scrollTo(0, 0);
}

function closeGiyuPlayer() {
  document.getElementById("giyu-video-frame").src = "";
  document.getElementById("giyu-player").classList.add("hidden");
  document.getElementById("giyu-section").classList.remove("hidden");
}

// Display all saved collections
displayAnime();
displayGiyuVideos();
displayWatchlist();



// Hide ZORVEXA loading screen quickly
document.addEventListener("DOMContentLoaded", function () {
  const loader = document.getElementById("ZORVEXA-loader");

  if (loader) {
    loader.style.transition = "opacity 0.2s ease";
    loader.style.opacity = "0";

    setTimeout(function () {
      loader.style.display = "none";
    }, 200);
  }
});

