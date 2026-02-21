const fs = require('fs');
const path = require('path');

// Try to load API_KEY from .env
let API_KEY = "e547e17d4e91f3e62a571655cd1ccaff"; // Default/Old key
try {
    const envPath = path.resolve(__dirname, '.env');
    if (fs.existsSync(envPath)) {
        const envContent = fs.readFileSync(envPath, 'utf8');
        const match = envContent.match(/VITE_TMDB_API_KEY=(.*)/);
        if (match && match[1]) {
            API_KEY = match[1].trim();
            console.log("Loaded API key from .env");
        }
    }
} catch (err) {
    console.log("Could not load .env file, using default key.");
}

const BASE_URL = "https://api.themoviedb.org/3";

const requests = {
    fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US`,
    fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_networks=213`,
};

async function testAPI() {
    try {
        console.log("Testing Trending...");
        const trendingLine = `${BASE_URL}${requests.fetchTrending}`;
        console.log(`URL: ${trendingLine}`);
        const trendingRes = await axios.get(trendingLine);
        console.log("Trending Status:", trendingRes.status);
        console.log("First Result:", trendingRes.data.results[0]?.title || trendingRes.data.results[0]?.name);
        console.log("Poster Path:", trendingRes.data.results[0]?.poster_path);

        console.log("\nTesting Netflix Originals...");
        const originalsLine = `${BASE_URL}${requests.fetchNetflixOriginals}`;
        console.log(`URL: ${originalsLine}`);
        const originalsRes = await axios.get(originalsLine);
        console.log("Originals Status:", originalsRes.status);
        console.log("First Result:", originalsRes.data.results[0]?.title || originalsRes.data.results[0]?.name);
        console.log("Poster Path:", originalsRes.data.results[0]?.poster_path);

    } catch (error) {
        console.error("API Error:", error.response ? error.response.data : error.message);
    }
}

testAPI();
