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
const backupImg = `https://placehold.co/500x750?text=No+Image`;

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
    return data.results || [];
}

async function getPopularMovies() {
    let url = `${baseAddress}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;
    const results = await getFromDB(url);
    return results;
}

// STEP 5 : Search by name (async) -> takes name, year, genre
// - Make the name safe for a URL (encodeURIComponent)
// - Add year only if typed
// - Keep only movies whose genre_ids include the genre (string vs number!)
// - Return the array
// Check : "batman" alone vs "batman" + Action

async function searchByName(nm = ``, yr = ``, gn = ``) {
    const searchAddress = `${baseAddress}/search/movie?api_key=${API_KEY}`;
    const nmEnc = nm !== `` ? `&query=${encodeURIComponent(nm)}` : ``;
    const yrEnc =
        yr !== `` ? `&primary_release_year=${encodeURIComponent(yr)}` : ``;
    const url = `${searchAddress}${nmEnc}${yrEnc}&page=1`;
    const searchResults = await getFromDB(url);

    let results = searchResults;

    if (gn !== ``) {
        results = searchResults.filter((movie) =>
            movie.genre_ids.includes(+gn),
        );
    }

    return results;
}

// STEP 6 : Discover by genre / year (async) -> takes genre, year
// - Fetch /discover/movie sorted by popularity
// - Add genre only if picked, year only if typed
// - Return the results
// Check : Comedy + 2010

async function discover(yr = ``, gn = ``) {
    const discAddress = `${baseAddress}/discover/movie?api_key=${API_KEY}`;
    let url = `${discAddress}&sort_by=popularity.desc`;
    if (yr !== ``) {
        url += `&primary_release_year=${yr}`;
    }
    if (gn !== ``) {
        url += `&with_genres=${gn}`;
    }
    const results = await getFromDB(url);
    return results;
}

// STEP 7 : Make one card -> takes one movie, returns an element
// - Match the sample card in index.html (same class names)
// - No poster  -> placeholder image
// - Year only  -> N/A if no date
// - Rating with one decimal -> N/A if missing
// - No overview -> "No description available."
// - Card click -> details function (Step 9)
function buildCard(movie) {
    let movieCard = document.createElement(`div`);
    movieCard.classList.add(`movie-card`);

    let img = document.createElement(`img`);
    img.classList.add(`movie-poster`);

    img.setAttribute(`src`, `${posterBaseAddress}${movie.poster_path}`);
    img.setAttribute(`onError`, `this.onerror=null; this.src='${backupImg}';`);
    img.setAttribute(`alt`, `${movie.title}`);
    img.setAttribute(`loading`, `lazy`);

    movieCard.appendChild(img);

    let info = document.createElement(`div`);
    info.classList.add(`movie-info`);

    let h3 = document.createElement(`h3`);
    h3.classList.add(`movie-title`);
    h3.textContent = movie?.title ?? `No title.`;

    let yr = document.createElement(`div`);
    yr.classList.add(`movie-year`);
    yr.textContent = (movie?.release_date ?? `N/A`).slice(0, 4);

    let p = document.createElement(`p`);
    p.classList.add(`movie-overview`);
    p.textContent = movie?.overview ?? `No description available.`;

    let rating = document.createElement(`div`);
    rating.classList.add(`movie-rating`);

    let star = document.createElement(`span`);
    star.classList.add(`rating-star`);
    star.textContent = `⭐`;

    let score = document.createElement(`span`);
    score.classList.add(`rating-score`);
    score.textContent =
        movie?.vote_average !== undefined
            ? movie.vote_average.toFixed(1)
            : `N/A`;

    rating.appendChild(star);
    rating.appendChild(score);

    info.appendChild(h3);
    info.appendChild(yr);
    info.appendChild(p);
    info.appendChild(rating);

    movieCard.appendChild(info);

    movieCard.addEventListener(`click`, (e) => {
        details(e.currentTarget);
    });

    movieCard.setAttribute(`title`, movie.title);
    movieCard.setAttribute(`overview`, movie.overview);
    movieCard.setAttribute(`released`, movie.release_date);
    movieCard.setAttribute(
        `rating`,
        movie?.vote_average !== undefined
            ? movie.vote_average.toFixed(1)
            : `N/A`,
    );

    return movieCard;
}

// STEP 8 : Show all cards -> takes the movies array
// - Spinner off
// - Empty array -> no-results box, stop
// - Show results, hide no-results
// - Clear the grid first
// - Make + add a card for every movie
// - Smooth scroll to the results

function showAllCards(movies) {
    hideLoading();
    if (movies.length === 0) showNoResults();
    else {
        moviesGrid.innerHTML = ``;
        movies.forEach((movie) => {
            let card = buildCard(movie);
            moviesGrid.appendChild(card);
        });

        noResults.style.display = `none`;
        resultsSection.style.display = ``;
        resultsSection.scrollIntoView();
    }
}

// STEP 9 : Movie details -> takes one movie
// - Title, full release date, rating /10, overview
// - alert is fine (bonus : a popup on the page)

function details(movie) {
    let messageObj = {
        title: movie.getAttribute(`title`),
        releasted: movie.getAttribute(`released`),
        rating: movie.getAttribute(`rating`),
        overview: movie.getAttribute(`overview`),
    };
    let message = Object.entries(messageObj)
        .map((entry) => {
            let key = entry[0][0].toUpperCase() + entry[0].slice(1);
            let val = entry[1];
            return `${key}: ${val}.`;
        })
        .join(`\n`);
    alert(`Details:\n\n${message}`);
}

// STEP 10 : Main search function (async)
// - Read name, genre, year (trim name and year)
// - Spinner on
// - name -> search by name | genre or year -> discover | nothing -> popular
// - Send the result to the show-all-cards function
// - try / catch : on error, log it and show the no-results box

async function boss() {
    try {
        const getName = movieName.value.trim().toLowerCase();
        const getYear = year.value.trim();
        const getGenre = genre.value;

        showLoading();

        let results = [];

        if (getName !== ``) {
            results = await searchByName(getName, getYear, getGenre);
        } else if (getYear == `` && getGenre == ``) {
            results = await getPopularMovies();
        } else {
            results = await discover(getYear, getGenre);
        }

        showAllCards(results);
    } catch (err) {
        showNoResults();
        console.log(err);
    }
}

searchBtn.addEventListener(`click`, boss());
movieName.addEventListener(`keydown`, (e) => {
    if (e.key === `Enter`) boss();
});
year.addEventListener(`keydown`, (e) => {
    if (e.key === `Enter`) boss();
});
genre.addEventListener(`keydown`, (e) => {
    if (e.key === `Enter`) boss();
});

boss();

// STEP 11 : Wire it up
// - Search button click        -> main search
// - Enter in the name box      -> main search
// - Enter in the year box      -> main search
// - Page finished loading      -> main search (popular movies on open)
