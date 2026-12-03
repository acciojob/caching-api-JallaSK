const fetchButton = document.getElementById("fetch-button");
const resultsDiv = document.getElementById("results");

const cache = new Map();

const fetchData = async () => {

    const cacheKey = "financial-data";

    const cachedData = cache.get(cacheKey);

    if (cachedData && Date.now() - cachedData.timestamp < 60000) {
        console.log("Serving data from cache");
        return cachedData.data;
    }

    console.log("Making API call");

const response = await fetch(
    "https://financialmarketdata.p.rapidapi.com/ACTUAL_ENDPOINT?PARAMETERS",
    {
        method: "GET",
        headers: {
            "X-RapidAPI-Key": "YOUR_API_KEY",
            "X-RapidAPI-Host": "financialmarketdata.p.rapidapi.com"
        }
    }
);

    if (!response.ok) {
        throw new Error("API request failed: " + response.status);
    }

    const data = await response.json();

    cache.set(cacheKey, {
        timestamp: Date.now(),
        data: data
    });

    return data;
};

