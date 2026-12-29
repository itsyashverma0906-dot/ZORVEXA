
exports.handler = async function () {
  try {
    const apiKey = process.env.TMDB_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          error: "TMDB API key is not configured."
        })
      };
    }

    const response = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`
    );

    if (!response.ok) {
      return {
        statusCode: response.status,
        body: JSON.stringify({
          error: "TMDB request failed."
        })
      };
    }

    const data = await response.json();

    const moviesWithTrailers = await Promise.all(
      data.results.map(async (movie) => {
        try {
          const videoResponse = await fetch(
            `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${apiKey}&language=en-US`
          );

          if (!videoResponse.ok) {
            return movie;
          }

          const videoData = await videoResponse.json();

          const trailer = videoData.results.find(
            video =>
              video.site === "YouTube" &&
              video.type === "Trailer" &&
              video.official === true
          ) || videoData.results.find(
            video =>
              video.site === "YouTube" &&
              video.type === "Trailer"
          );

          return {
            ...movie,
            trailerId: trailer ? trailer.key : null
          };

        } catch (error) {
          return {
            ...movie,
            trailerId: null
          };
        }
      })
    );

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(moviesWithTrailers)
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Something went wrong."
      })
    };
  }
};
