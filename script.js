const fetchButton = document.getElementById("fetch-button");
const resultsDiv = document.getElementById("results");

const cache = new Map();

const fetchData = async () => {

    const cacheKey = "financialmarketdata";

    const cachedData = cache.get(cacheKey);

    if (cachedData && Date.now() - cachedData.timestamp < 60000) {
        console.log("Serving data from cache");
        return cachedData.data;
    }

    console.log("Making API call");

    const response = await fetch("https://financialmarketdata.p.rapidapi.com");

    const data = await response.json();

    cache.set(cacheKey, {
        timestamp: Date.now(),
        data: data
    });

    return data;
};

const displayData = (data) => {
    resultsDiv.textContent = JSON.stringify(data);
};

fetchButton.addEventListener("click", async () => {
    const data = await fetchData();
    displayData(data);
});

