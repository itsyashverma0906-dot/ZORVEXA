
exports.handler = async function () {
  try {
    const apiKey = process.env.YOUTUBE_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "YouTube API key missing." })
      };
    }

    const params = new URLSearchParams({
      key: apiKey,
      part: "snippet",
      q: "Shemaroo Movies full movie",
      type: "video",
      videoDuration: "long",
      maxResults: "20"
    });

    const response = await fetch(
      "https://www.googleapis.com/youtube/v3/search?" + params
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: response.status,
        body: JSON.stringify({
          error: data.error?.message || "YouTube API request failed."
        })
      };
    }

    const movies = (data.items || []).map(item => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      channel: item.snippet.channelTitle,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.high?.url || ""
    }));

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(movies)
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
