// =====================================================
// CineSearch : write all your JavaScript in this file
// Full details for every step are in README.md
// Check the browser after every step before moving on
// =====================================================

// STEP 1 : Settings
// - Your TMDB API key
// - Base address : https://api.themoviedb.org/3
// - Poster base address : https://image.tmdb.org/t/p/w500
// Check : console.log all three
const API_KEY = "e3ec4dd3f81f8ef58445175295f554de";
const baseAddress = `https://api.themoviedb.org/3`;
const posterBaseAddress = `https://image.tmdb.org/t/p/w500`;

console.log(
    `API key: ${API_KEY}. Base address: ${baseAddress}. Poster base: ${posterBaseAddress}.`,
);

// STEP 2 : Grab the elements
// Ids : movieName, genre, year, searchBtn, loading,
//       resultsSection, moviesGrid, noResults
// Check : none of them should log as null

const movieName = document.querySelector(`#movieName`);
const genre = document.querySelector(`#genre`);
const year = document.querySelector(`#year`);
const searchBtn = document.querySelector(`#searchBtn`);
const loading = document.querySelector(`#loading`);
const resultsSection = document.querySelector(`#resultsSection`);
const moviesGrid = document.querySelector(`#moviesGrid`);
const noResults = document.querySelector(`#noResults`);

console.log(movieName);
console.log(genre);
console.log(year);
console.log(searchBtn);
console.log(loading);
console.log(resultsSection);
console.log(moviesGrid);
console.log(noResults);

// STEP 3 : Show / hide helpers
// - showLoading   : spinner on, results off, no-results off
// - hideLoading   : spinner off
// - showNoResults : spinner off, results off, no-results on
// Check : call each by hand, watch the page, then remove the calls

function showLoading() {
    loading.style.display = ``;
    resultsSection.style.display = `none`;
    noResults.style.display = `none`;
}

function hideLoading() {
    loading.style.display = `none`;
}

function showNoResults() {
    hideLoading();
    // loading.style.display = `none`;
    resultsSection.style.display = `none`;
    noResults.style.display = ``;
}

// STEP 4 : Popular movies (async)
// - Fetch /movie/popular
// - Return the results array (empty array if missing)
// Check : log it, open one movie object and see what's inside

// no try / catch here : if the fetch fails, let the error go up
// so the main search function (Step 10) can catch it and show "no results"
async function getFromDB(url) {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

async function getPopularMovies() {
    let url = `${baseAddress}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;
    const data = await getFromDB(url);
    // console.log(data.results);
    return data.results || [];
}

// STEP 5 : Search by name (async) -> takes name, year, genre
// - Make the name safe for a URL (encodeURIComponent)
// - Add year only if typed
// - Keep only movies whose genre_ids include the genre (string vs number!)
// - Return the array
// Check : "batman" alone vs "batman" + Action

// STEP 6 : Discover by genre / year (async) -> takes genre, year
// - Fetch /discover/movie sorted by popularity
// - Add genre only if picked, year only if typed
// - Return the results
// Check : Comedy + 2010

// STEP 7 : Make one card -> takes one movie, returns an element
// - Match the sample card in index.html (same class names)
// - No poster  -> placeholder image
// - Year only  -> N/A if no date
// - Rating with one decimal -> N/A if missing
// - No overview -> "No description available."
// - Card click -> details function (Step 9)

// STEP 8 : Show all cards -> takes the movies array
// - Spinner off
// - Empty array -> no-results box, stop
// - Show results, hide no-results
// - Clear the grid first
// - Make + add a card for every movie
// - Smooth scroll to the results

// STEP 9 : Movie details -> takes one movie
// - Title, full release date, rating /10, overview
// - alert is fine (bonus : a popup on the page)

// STEP 10 : Main search function (async)
// - Read name, genre, year (trim name and year)
// - Spinner on
// - name -> search by name | genre or year -> discover | nothing -> popular
// - Send the result to the show-all-cards function
// - try / catch : on error, log it and show the no-results box

// STEP 11 : Wire it up
// - Search button click        -> main search
// - Enter in the name box      -> main search
// - Enter in the year box      -> main search
// - Page finished loading      -> main search (popular movies on open)
