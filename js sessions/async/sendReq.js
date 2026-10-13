// XMLHttpRequest + PROMISE
// Same request code as callback.js, but now we wrap it inside a promise.
// So instead of passing a callback in, we get a promise back,
// and use .then() and .catch() on it. No more pyramid.

// free API that sends back one random joke in one line
const url = "https://v2.jokeapi.dev/joke/Any?type=single";

// sendRequest now takes only the url, no callback
function sendRequest(url) {
  // give back a promise right away. The answer will come later.
  return new Promise((resolve, reject) => {
    // make the request object
    const request = new XMLHttpRequest();

    // listen for every stage change of the request
    request.addEventListener("readystatechange", () => {
      // done and OK -> turn the text into an object and RESOLVE with it
      // this object will land inside .then()
      if (request.readyState === 4 && request.status === 200)
        resolve(JSON.parse(request.responseText));
      // done but NOT OK -> REJECT, this message will land inside .catch()
      if (request.readyState === 4 && request.status !== 200)
        reject("Failed to fetch");
    });

    // get it ready, GET means just read data
    request.open("GET", url);
    // send it off
    request.send();
  });
}

// now each request is just : send it, then print it, or catch the error
// this one's flat and easy to read, compared to callback hell
// NOTE : these 7 requests all go out at the SAME time, not one by one.
// whichever answer comes back first gets printed first,
// so the order of jokes can be different every time you refresh.
sendRequest(url)
  // the parsed joke object we resolved with comes in as data
  .then((data) => console.log(data))
  // the "Failed to fetch" message we rejected with comes in as err
  .catch((err) => console.log(err));
// same thing again, 6 more times
sendRequest(url)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
sendRequest(url)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
sendRequest(url)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
sendRequest(url)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
sendRequest(url)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
sendRequest(url)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

// if you DO want them one after another, you return the next promise inside .then :
// sendRequest(url)
//   .then((data) => { console.log(data); return sendRequest(url); })
//   .then((data) => { console.log(data); return sendRequest(url); })
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err)); // one catch handles a fail at ANY step
