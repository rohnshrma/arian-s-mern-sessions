// FETCH
// Writing all that XMLHttpRequest code every time is a lot of work.
// fetch() is the newer, shorter way built into the browser.
// It already gives back a promise, so we don't have to make one ourselves.

// free API that sends back one random joke in one line
const url = "https://v2.jokeapi.dev/joke/Any?type=single";

// send a GET request to the url (GET is the default, so we don't write it)
fetch(url)
  // first .then gets a "response" object. It has the status, headers etc.
  // but the actual data inside it isn't ready to use yet
  .then((response) => {
    // .json() reads the body and turns it into a JS object (like JSON.parse did)
    // it ALSO gives back a promise, so we return it and wait in the next .then
    return response.json();
  })
  // now we have the real object, so we print only the joke part
  .then((data) => console.log(data.joke))
  // runs if anything above fails, like no internet
  .catch((err) => {
    console.log(err);
  });

// heads up : fetch only goes to .catch when the request can't happen at all (no internet,
// wrong address). If the server answers with 404 or 500, fetch thinks that's fine
// and still goes to .then. To catch those too, check response.ok :
// if (!response.ok) throw new Error("Server said no : " + response.status);
