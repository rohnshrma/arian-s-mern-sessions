// =====================================================
// CineSearch : write all your JavaScript in this file
// Full details for every step are in README.md
// Check the browser after every step before moving on
// =====================================================

// STEP 1 : Settings
// - API key (comes from config.js, don't type it here)
// - Base address : https://api.themoviedb.org/3
// - Poster base address : https://image.tmdb.org/t/p/w500
// Check : console.log all three

// STEP 2 : Grab the elements
// Ids : movieName, genre, year, searchBtn, loading,
//       resultsSection, moviesGrid, noResults
// Check : none of them should log as null

// STEP 3 : Show / hide helpers
// - showLoading   : spinner on, results off, no-results off
// - hideLoading   : spinner off
// - showNoResults : spinner off, results off, no-results on
// Check : call each by hand, watch the page, then remove the calls

// STEP 4 : Popular movies (async)
// - Fetch /movie/popular
// - Return the results array (empty array if missing)
// Check : log it, open one movie object and see what's inside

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
