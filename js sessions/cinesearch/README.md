# Project : CineSearch, a Movie Search App (with DOM)

In CineScope you built a movie app that lived in the console. Now you give it a real screen.

The HTML and CSS are already done for you in this folder. Your job is **only the JavaScript** in `script.js`. Don't touch the class names or ids in the HTML, the CSS depends on them.

---

## What the app does

1. When the page opens, it shows popular movies straight away.
2. The user can type a movie name, pick a genre, type a year, or mix all three.
3. They click **Search Movies** (or press Enter) and the grid fills with movie cards.
4. While it's loading, a spinner shows. If nothing comes back, a "No movies found" box shows.
5. Clicking a card shows that movie's details.

---

## Setup

1. Get your free TMDB API key (same as CineScope : themoviedb.org > Settings > API, copy the short **API Key**).
2. Make `config.js` in this folder with one line :
   ```js
   const API_KEY = "paste-your-key-here";
   ```
3. `config.js` is already in `.gitignore`. Never push your key. `config.example.js` is there to show others what to make.
4. Open `index.html` with Live Server. Open the console (`F12`) and keep it open the whole time.

> TMDB blocked on your Wi-Fi (Jio does this)? Use a phone hotspot from another network.

---

## The files

| File | What's in it |
|------|--------------|
| `index.html` | The page. Done. Has a commented sample card inside `#moviesGrid`, read it. |
| `styles.css` | All the styling. Done. |
| `config.js` | Your API key. You make this. |
| `script.js` | Empty, only step comments. **You write everything here.** |

### Ids you'll need from the HTML

`movieName`, `genre`, `year`, `searchBtn`, `loading`, `resultsSection`, `moviesGrid`, `noResults`

Note : `loading`, `resultsSection` and `noResults` all start hidden (`display: none`). Showing and hiding them is your job.

### The addresses you'll use

All start with `https://api.themoviedb.org/3`. All need `api_key=YOUR_KEY`.

| What | Address (after `/3`) | Extra options you can add |
|------|----------------------|---------------------------|
| Popular movies | `/movie/popular` | `page` |
| Search by name | `/search/movie` | `query`, `year`, `page` |
| By genre / year | `/discover/movie` | `with_genres`, `year`, `sort_by=popularity.desc` |

Each one sends back `{ results: [ movie, movie, ... ] }`.

Posters : TMDB only gives you the end of the address, like `/abc123.jpg`. Put `https://image.tmdb.org/t/p/w500` in front of it.

The genre dropdown values are already TMDB genre ids (Action is `28`, Comedy is `35`, and so on).

---

## Steps

Do them in order. Check the browser after every step before moving on.

### Step 1 : Settings

Make three constants at the top : the API key (from `config.js`), the base address, and the poster base address.

**Check :** `console.log` them. All three should print.

### Step 2 : Grab the elements

Use the ids above to grab all 8 elements and keep each in its own variable.

**Check :** `console.log` each one. None should be `null`. If one is, your id spelling is off.

### Step 3 : Show / hide helpers

Write three small functions :

- **showLoading** : spinner on, results off, no-results off.
- **hideLoading** : spinner off.
- **showNoResults** : spinner off, results off, no-results on.

**Check :** call each one by hand at the bottom of the file and watch the page change. Then remove those calls.

### Step 4 : Popular movies

Write an `async` function that fetches popular movies and **returns** the `results` array. If `results` is missing, return an empty array.

**Check :** call it, `console.log` what comes back. You should see about 20 movie objects. Open one and see what's inside (`title`, `poster_path`, `release_date`, `vote_average`, `overview`, `genre_ids`).

### Step 5 : Search by name

Write an `async` function that takes a name, a year and a genre.

- Build the search address with the name in it. Names can have spaces and symbols, so make the name safe for a URL first (look up `encodeURIComponent`).
- Only add the year if the user typed one.
- The search address can't filter by genre. So after you get the results, keep only the movies whose `genre_ids` include the chosen genre. Careful : the dropdown gives you a string, `genre_ids` has numbers.
- Return the final array.

**Check :** search "batman" with no genre, then with Action. The second list should be the same or smaller.

### Step 6 : Discover by genre / year

Write an `async` function that takes a genre and a year. Build the discover address, sorted by popularity. Add genre only if picked, add year only if typed. Return the results.

**Check :** Comedy + 2010 should give you comedies from 2010.

### Step 7 : Make one card

Write a function that takes **one** movie and returns a card element (don't add it to the page here, just return it).

- Build it to match the sample card in `index.html`, same class names.
- No poster? Use a placeholder image, e.g. `https://placehold.co/500x750?text=No+Image`.
- Show only the **year**, not the full date. No date? Show `N/A`.
- Rating with **one** decimal (`7.456` becomes `7.5`). No rating? `N/A`.
- No overview? Show "No description available."
- When the card is clicked, call the details function (Step 9).

**Check :** make a card from one movie, add it to the grid by hand, see if it looks right.

### Step 8 : Show all cards

Write a function that takes the movies array and :

1. Turns the spinner off.
2. If the array is empty, shows the no-results box and stops.
3. Otherwise shows the results section, hides no-results.
4. **Clears the grid first** (or old cards pile up with new ones).
5. Makes a card for every movie and adds it to the grid.
6. Scrolls smoothly down to the results (look up `scrollIntoView`).

### Step 9 : Movie details

Write a function that takes one movie and shows its title, full release date, rating out of 10 and overview. An `alert` is fine for now.

**Bonus :** instead of an alert, build a small popup box on the page.

### Step 10 : The main search function

This is the boss function. It's `async`.

1. Read the name, genre and year from the form. Trim the name and year.
2. Turn the spinner on.
3. Decide what to call :
   - name typed → search by name (pass year and genre too)
   - no name, but genre or year → discover
   - nothing at all → popular
4. Send whatever comes back to the show-all-cards function.
5. Wrap all of this in `try / catch`. If anything fails, log the error and show the no-results box.

### Step 11 : Wire it up

- Search button click → main search function.
- Enter key in the name box → main search function.
- Enter key in the year box → main search function.
- When the page finishes loading → main search function (so popular movies show on open).

---

## Test it end to end

Go through every line. Each one should work before you call it done.

- [ ] Page opens → spinner shows for a moment, then popular movies appear.
- [ ] Type "inception", click Search → Inception shows up.
- [ ] Type "inception", press Enter → same thing.
- [ ] Type "batman" + pick Action → only action Batman movies.
- [ ] Clear the name, pick Horror → popular horror movies.
- [ ] Clear everything, type 1995 in year, press Enter → movies from 1995.
- [ ] Horror + 2015 → horror movies from 2015.
- [ ] Type "asdfghjkl" → "No movies found" box, no spinner stuck on screen.
- [ ] Clear everything, search → back to popular movies.
- [ ] Search twice in a row → old cards are gone, only new ones show.
- [ ] A movie with no poster shows the placeholder, not a broken image.
- [ ] Ratings show one decimal. Years show only the year.
- [ ] Click any card → details show for **that** movie.
- [ ] Turn off Wi-Fi, search → no-results box shows, error in console, page doesn't freeze.
- [ ] Shrink the browser to phone size → layout still looks fine.
- [ ] Console has no red errors in normal use.
- [ ] `config.js` is **not** in your `git status` before you push.

---

## Rules

- Only `script.js` (and your `config.js`). Don't edit the HTML or CSS to make your JS easier.
- Use `async / await` for every fetch, not `.then()`.
- One function, one job. Fetch functions return data, they don't touch the page.
- No copy pasting from the internet or AI. If you're stuck, `console.log` and read the data.

## Stretch goals

1. Real popup for details instead of `alert`.
2. "Load more" button using the `page` option.
3. Show "Showing 20 results for batman" above the grid.
4. Remember the last search in `localStorage` and run it again on page open.
