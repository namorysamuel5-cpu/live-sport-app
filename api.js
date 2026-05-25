async function getMatches() {
  const url = "https://api-football-v1.p.rapidapi.com/v3/fixtures?live=all";

  try {
    const res = await fetch(url, {
      headers: {
        "X-RapidAPI-Key": CONFIG.API_KEY,
        "X-RapidAPI-Host": CONFIG.API_HOST
      }
    });

    const data = await res.json();
    return data.response || [];

  } catch (err) {
    console.log("API error:", err);
    return [];
  }
}