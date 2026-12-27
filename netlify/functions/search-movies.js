
exports.handler = async function (event) {
  const query = event.queryStringParameters?.q;
  const imdbID = event.queryStringParameters?.id;

  if (!query && !imdbID) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        error: "Movie name or IMDb ID is required"
      })
    };
  }

  const apiKey = process.env.OMDB_API_KEY?.trim();

  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "API key is not configured"
      })
    };
  }

  try {
    const params = new URLSearchParams({
      apikey: apiKey,
      ...(imdbID
        ? { i: imdbID, plot: "full" }
        : { s: query })
    });

    const response = await fetch(
      "https://www.omdbapi.com/?" + params.toString()
    );

    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Movie request failed"
      })
    };
  }
};
