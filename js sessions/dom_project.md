# Project : CineScope, a Console Movie App

You've now done variables, strings, operators, conditions, loops, functions, arrays, objects, classes, and the whole async journey : callbacks, promises, `fetch` and `async/await`. In this project you put **all of it together** in one app that gets real movie data from the internet.

The data comes from **The Movie Database (TMDB)**, the same site lots of real movie apps use.

The app runs in the browser. You talk to it with `prompt()` and `alert()`, and it prints lists, tables and reports in the console (`F12` > Console). **No DOM in this project.** No `querySelector`, no HTML design, no CSS. Just JavaScript and the console. (We'll give this app a proper screen in the next project, using DOM.)

---

## The story

A movie buff opens your app. It loads the list of movie genres in the background, greets the user, and shows a menu. From there they can see what's trending, search for any movie, open its full details and cast, keep a watchlist, give their own ratings, and see stats about their watchlist. When they're done, they pick Exit.

---

## Setup

### 1. Get your free TMDB API key

1. Go to [themoviedb.org](https://www.themoviedb.org/) and make a free account.
2. Go to **Settings > API** and ask for a key (pick "Developer", fill the form, any website name is fine).
3. Copy the **API Key** (the short one, not the long "Read Access Token").

> **If TMDB doesn't open :** some internet providers in India (like Jio) block it. Try a different Wi-Fi or a phone hotspot from another network. Your app must also work without internet using a backup list (see Step 9), so you can keep building even if it's blocked.

### 2. Make the files

1. Make a new folder called `movie-project` inside `js sessions`.
2. Inside it make `index.html`, `config.js` and `app.js`.
3. In `config.js` write only one line : `const API_KEY = "paste-your-key-here";`
4. In `index.html` load **both** files, config first :
   ```html
   <script src="./config.js"></script>
   <script src="./app.js"></script>
   ```
5. Make a `.gitignore` file in `movie-project` with `config.js` in it. **Never push your API key to GitHub.** Push a `config.example.js` instead, with `const API_KEY = "";` in it, so others know what to make.

### 3. The addresses (endpoints) you'll use

Every address starts with `https://api.themoviedb.org/3` and ends with `?api_key=YOUR_KEY` (or `&api_key=YOUR_KEY` if there's already a `?`).

| What | Address (after `/3`) | What you get back |
|------|----------------------|-------------------|
| All genres | `/genre/movie/list` | `{ genres: [ { id, name }, ... ] }` |
| Trending this week | `/trending/movie/week` | `{ results: [ movie, ... ] }` |
| Popular | `/movie/popular?page=1` | `{ page, total_pages, results: [ ... ] }` |
| Top rated | `/movie/top_rated` | `{ results: [ ... ] }` |
| Search | `/search/movie?query=batman` | `{ results: [ ... ] }` |
| One movie in full | `/movie/550` | `{ title, runtime, budget, revenue, genres, tagline, ... }` |
| Cast and crew | `/movie/550/credits` | `{ cast: [ { name, character } ], crew: [ ... ] }` |

A movie inside `results` looks like this (only the parts you need) :

```js
{
  id: 550,
  title: "Fight Club",
  release_date: "1999-10-15",
  vote_average: 8.4,
  vote_count: 29000,
  genre_ids: [18, 53],
  overview: "A ticking-time-bomb insomniac and ...",
  original_language: "en",
  popularity: 61.4
}
```

Open one of these addresses in a new browser tab first (with your key at the end) to see the real data before you write any code.

---

## Step 1 : One helper to build addresses (Functions + Strings)

Write a function `buildUrl(path, extra)` that gives back the full address.

- `buildUrl("/movie/550")` gives `https://api.themoviedb.org/3/movie/550?api_key=...`
- `buildUrl("/search/movie", "query=star wars")` gives `...search/movie?api_key=...&query=star%20wars`
- Use a template literal. Use `encodeURIComponent()` on the search word so spaces and symbols don't break the address.

Every request in the app must go through this function. Nobody types the base address twice.

---

## Step 2 : Load genres with XMLHttpRequest + a callback (the old way)

Genres come back as ids (`18`, `53`), not names. You need a lookup to turn `18` into `"Drama"`.

- Write `loadGenres(cb)` using **XMLHttpRequest**, exactly the way we did in `async/callback.js`.
- Call `cb(null, genres)` when it works and `cb("Could not load genres", null)` when it fails. Error first, data second.
- In the callback, turn the array into a **lookup object** using `reduce` with `{}` as the starting value :
  ```js
  { 18: "Drama", 53: "Thriller", 28: "Action", ... }
  ```
- If it fails, use a small backup object you type yourself with at least 5 genres.

**Important :** `prompt()` freezes the page while it waits. If you show the menu at the top of the file, the request never gets the chance to finish. **Start the app from inside this callback**, after genres are ready.

---

## Step 3 : Wrap XMLHttpRequest in a Promise

Write `sendRequest(url)` that gives back a **Promise**, the same as `async/sendReq.js`.

- `resolve` with the parsed object when `readyState` is 4 and `status` is 200.
- `reject` with a message when `readyState` is 4 and `status` is not 200.
- If `status` is **401**, reject with `"Your API key is wrong"`. If it's **404**, reject with `"Movie not found"`. Use a **lookup object** of status codes and messages, not an if/else chain, with a fallback message using `??`.

Use `sendRequest` with **`.then()` and `.catch()`** (not async/await) for the **Trending** option.

---

## Step 4 : Use `fetch` for search

For the **Search** option, use `fetch()` with `.then()` chains, like `async/fetch.js`.

- Remember `fetch` only goes to `.catch` when there's no internet. Check `response.ok` yourself and `throw new Error(...)` if it's false.
- After that, every other request in the app (details, cast, popular, top rated) must use **`async / await` with `try / catch`**, like `async/async.js`.

So by the end your app uses all four ways : callback, promise `.then`, `fetch`, and `async/await`. Write a comment above each one saying which way it uses and why.

---

## Step 5 : Classes

**`Movie`**
- constructor takes one raw movie object from the API and copies out `id, title, year, rating, votes, genreIds, overview, language`
- `year` is just the first 4 letters of `release_date` (use `slice`). If there's no date, use `"N/A"`.
- method `genreNames(lookup)` gives back the names joined with commas, like `"Drama, Thriller"` (`map` + `join`). Unknown ids become `"Other"` (use `??`).
- method `label()` gives back one neat line using `padEnd`, `padStart` and `toFixed(1)` :
  ```
  #550     Fight Club ........................ 1999   ★ 8.4
  ```
- method `isHit()` gives back `true` if rating is 7.5 or more **and** votes are more than 1000.

**`MovieDetails extends Movie`**
- constructor takes the raw object from `/movie/{id}`. Call `super(raw)` first.
- adds `runtime, budget, revenue, tagline`
- method `runtimeText()` turns `139` into `"2h 19m"` (use `Math.floor` and `%`)
- method `profit()` gives back `revenue - budget`. If either is `0`, give back `null`.

**`User`**
- constructor takes `name, favouriteGenre`
- has `watchlist` (starts as `[]`) and `myRatings` (starts as `{}`, an object like `{ 550: 9, 13: 7 }`)

**Mixin**
- Make a plain object `Reportable` with a method `printWatchlist()` that does `console.table()` of the watchlist with only `id, title, year, rating` (use `map`).
- Copy it into `User` with `Object.assign(User.prototype, Reportable)`.

Every time movies arrive from the API, turn the plain objects into `Movie` objects with `.map()` and `new Movie(...)`.

---

## Step 6 : Sign up (Strings + Conditions + Loops)

Before the menu, ask for :

| Field | Rules |
|-------|-------|
| Name | not empty after `trim()`, at least 3 letters, no numbers in it |
| Favourite genre | must be one of the genre names you loaded (ignore capital letters) |

- Keep asking until each one is right, and tell them **which rule** failed.
- Keep the rules in an array, each rule has a `test` function and a `message` (like `loops.md` task 1). One function checks any field, using `for` and `break`.
- Show the genre list in the prompt so they know what they can type (`Object.values` + `join`).
- Make the name start with a capital letter (`charAt`, `toUpperCase`, `slice`).
- Greet them : `Welcome Rohan! Grab some popcorn, your favourite genre is Action.`

---

## Step 7 : The menu (Array of objects + while loop)

Build the menu like the bank menu in `loops.js` : an `actions` array where each item has a `label` and a `run` function. The menu text is made from this array with `map` and `join`. Adding a new option should mean adding only one more object to the array.

Since some `run` functions wait for the internet, make them `async`, and `await action.run()` inside an `async` menu loop.

| # | Option | What it does | Must use |
|---|--------|--------------|----------|
| 1 | Trending this week | Print the top 10 trending movies with `label()` and genre names | `sendRequest` + `.then/.catch`, `slice`, `forEach` |
| 2 | Search a movie | Ask for a name, show matches. If none, say `No movies found for "xyz"` | `fetch`, `response.ok`, `filter`, `length` |
| 3 | Movie details | Ask for a movie id, print the full card (see below) | `async/await`, `try/catch`, `MovieDetails` |
| 4 | Cast of a movie | Ask for an id, print the top 5 actors as `Name as Character` | `async/await`, `slice`, `map`, `join` |
| 5 | Popular, page by page | Show page 1. Ask `n` for next, `p` for previous, `x` to stop. Don't go below page 1 or above `total_pages` | `while` loop, `break`, `continue`, ternary |
| 6 | Top rated in my genre | Get top rated, keep only movies with the user's favourite genre id | `async/await`, `filter`, `includes` |
| 7 | Add to watchlist | Ask for an id, get the movie, add it. Don't allow the same movie twice | `find` or `some`, `push` |
| 8 | View watchlist | Print it with `printWatchlist()` from the mixin, then the total count | mixin, `console.table` |
| 9 | Remove from watchlist | Ask for an id, remove it | `findIndex`, `splice` |
| 10 | Rate a movie | Ask for an id from the watchlist and a score from 1 to 10 | bracket notation `myRatings[id] = score`, `Number.isInteger` |
| 11 | Watchlist stats | See Step 8 | `reduce`, `some`, `every`, `sort` |
| 12 | Exit | Say bye with the user's name and stop | `break` |

Wrong menu input (`abc`, `0`, `-3`, `2.5`, `99`) must show an error and bring the menu back. Clicking **Cancel** (`prompt` gives back `null`) should close the app.

### The movie details card (option 3)

```
================ MOVIE CARD ================
Fight Club (1999)
"Mischief. Mayhem. Soap."
--------------------------------------------
Genres   : Drama, Thriller
Runtime  : 2h 19m
Rating   : ★ 8.4  (29,000 votes)   HIT
Budget   : $63,000,000
Revenue  : $100,853,753
Profit   : $37,853,753
--------------------------------------------
A ticking-time-bomb insomniac and a
slippery soap salesman channel primal ...
============================================
```

- Show `HIT` only if `isHit()` is true (ternary).
- If there's no tagline, skip that line. If `profit()` is `null`, show `Profit : not known`.
- Numbers with commas : use `toLocaleString()`.
- Cut the overview to 120 letters and add `...` if it was longer (`length`, `slice`).
- Use a `for` loop to print the overview in lines of around 45 letters, so it doesn't run off as one long line. (Hint : `split(" ")` into words and keep adding words until the line gets too long.)

---

## Step 8 : Watchlist stats (reduce, some, every)

If the watchlist is empty, say so and go back. Otherwise print :

- Total movies in the watchlist
- Average TMDB rating (`reduce`, then divide, `toFixed(1)`)
- Your average rating, only counting movies you've rated (`Object.values` + `reduce`)
- Highest and lowest rated movie (`reduce` or a copied array with `sort`, don't change the original order)
- How many movies per genre, as an object like `{ Action: 3, Drama: 2 }`. Use `reduce` with `{}`, the same as the letter counter in `array.js`.
- Oldest and newest movie by year
- `"Is any movie a HIT?"` (`some`)
- `"Are all movies after the year 2000?"` (`every`)
- A **mood** line picked from a rule table, not an if/else chain :
  ```js
  const moods = [
    { min: 8, text: "You have amazing taste" },
    { min: 6.5, text: "Solid picks" },
    { min: 0, text: "Living dangerously, huh?" },
  ];
  ```
  Use `.find()` to pick the first row where the average rating is `>= min`.

---

## Step 9 : When the internet fails (Error handling)

Your app must **never crash**, whatever happens.

- Keep a `backupMovies` array of at least **8 movies** you type yourself, in the same shape as the API.
- If Trending, Popular or Top rated fail, print `"Could not reach TMDB, showing saved movies"` and use the backup list instead.
- If Details or Cast fail, print the reason that came from `reject` or `throw` and go back to the menu.
- A wrong id (like `999999999`) should say `"Movie not found"`, not crash.
- Nothing should ever show `NaN`, `undefined` or `null` to the user.

---

## Rules (read these twice)

1. **No long if/else chains for things that are really data.** Status code messages, moods and sign-up rules go in arrays or objects.
2. `const` for things that never get a new value, `let` for things that do. No `var`.
3. Template literals (`` `${}` ``) for messages, not `+` everywhere.
4. Keep every `run` function short. If it gets long, move parts into their own helper functions (like `askForId()`, `printCard()`).
5. Write at least **one callback function of your own** besides `loadGenres`. For example `printList(movies, formatFn)` where you pass in how each line should look, or `askUntilValid(question, rules)`.
6. One helper `askForId()` should ask for a movie id and keep asking until it's a whole number above 0. Every option that needs an id uses it.
7. Write a comment in your own words above every function saying what it does.

---

## Topics checklist

Tick each one when you've used it. You need all of them.

- [ ] Variables (`let`, `const`) and data types
- [ ] String methods : `trim`, `toLowerCase`, `toUpperCase`, `includes`, `slice`, `charAt`, `split`, `padEnd`, `padStart`
- [ ] Template literals
- [ ] Arithmetic (`%`, `Math.floor`), comparison and logical operators (`&&`, `||`, `!`)
- [ ] `??` and ternary `? :`
- [ ] `if / else`
- [ ] `for` loop and `while` loop, with `break` and `continue`
- [ ] Normal functions and arrow functions
- [ ] A callback you wrote yourself
- [ ] Array methods : `push`, `splice`, `slice`, `forEach`, `map`, `filter`, `find`, `findIndex`, `sort`, `reduce`, `some`, `every`, `includes`, `join`
- [ ] Objects : dot and bracket notation, objects inside arrays, lookup objects, `Object.values`
- [ ] Class with `constructor` and methods
- [ ] `extends` and `super`
- [ ] Mixin with `Object.assign(... .prototype, ...)`
- [ ] `XMLHttpRequest` with a callback (error first, data second)
- [ ] `new Promise` with `resolve` and `reject`, used with `.then` and `.catch`
- [ ] `fetch` with `response.ok` and `response.json()`
- [ ] `async / await` with `try / catch`
- [ ] Handling a failed request without crashing

---

## Bonus (only if everything above is done)

1. **Two at once :** for Movie details, get `/movie/{id}` and `/movie/{id}/credits` at the same time using `Promise.all([...])` and `await` both together. Print the card and the cast in one go.
2. **Recommend me something :** ask for a movie id, call `/movie/{id}/recommendations`, and show the top 5 that aren't already in the watchlist.
3. **Sort the watchlist :** ask "rating", "year" or "title" and print it sorted. Use a lookup object of sort functions, not if/else.
4. **Loading dots :** while a request is going, print `Loading.` `Loading..` `Loading...` with `setInterval`, and stop it with `clearInterval` when the data arrives.

---

## How you'll be marked

| Part | Marks |
|------|-------|
| All four async ways used properly (callback, promise, fetch, async/await) | 20 |
| Backup data and error messages, app never crashes | 10 |
| Classes, inheritance and the mixin | 15 |
| Sign-up with a rule array | 5 |
| Menu built from data, handles wrong input and Cancel | 10 |
| Trending, search, details card, cast, popular paging, top rated | 15 |
| Watchlist add / view / remove / rate | 10 |
| Stats | 10 |
| Clean code : good names, comments, no repeating yourself, API key not on GitHub | 5 |
| **Total** | **100** |

---

## Test it yourself before you submit

Every one of these should give a sensible message, not a crash :

- Type `abc`, `0`, `-3`, `2.5` and `99` in the menu
- Click Cancel on the menu
- Search for `asdfghjkl` (nothing should be found)
- Search for `star wars` (with a space)
- Open details for id `550`, then for `999999999`
- Add the same movie to the watchlist twice
- Rate a movie `11`, `0` and `7.5`
- Remove a movie that isn't in the watchlist
- Open stats with an empty watchlist
- Press `p` on page 1 of Popular
- Put a wrong API key in `config.js` and reload (should say the key is wrong)
- Turn off your Wi-Fi and reload (backup genres and movies should load)

---

## Submit

Push your `movie-project` folder to GitHub with at least **6 commits** as you go (not one big commit at the end), with clear messages like `add search using fetch`, not `update`. Check on GitHub that `config.js` is **not** there.

Enjoy the show!
