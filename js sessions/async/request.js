// ASYNC JS + HTTP REQUESTS (the old way, using XMLHttpRequest)
// Sync means : do one thing, wait till it's done, then do the next.
// Async means : start something slow (like getting data from the internet),
// don't sit and wait, carry on with other work, and get told when it's ready.
// Like ordering food at a counter : you get a token, sit down, and they call your number.

// the address (URL) of the server we want data from
// this one is a free API that sends back a random joke
const url = "https://v2.jokeapi.dev/joke/Any";
// XMLHttpRequest is the browser's built-in tool for talking to a server
// "new" makes a fresh request object for us (same "new" we used with classes)
// this only works in the browser, not in plain Node.js
const request = new XMLHttpRequest();

// addEventListener means "when this thing happens, run this function"
// "readystatechange" fires every time the request moves to a new stage (see the list at the bottom)
// the arrow function is our callback, the browser calls it for us at each stage
request.addEventListener("readystatechange", () => {
  // readyState 4 means the request is fully done
  // status 200 means the server said "OK, here is your data"
  // we need BOTH to be true to know we got good data
  if (request.readyState === 4 && request.status === 200) {
    // responseText is the reply from the server, but it comes as one long STRING
    // JSON.parse turns that string into a real JS object we can use, like joke.category
    console.log(JSON.parse(request.responseText));
  }
  // done (4) but status is not 200, so something went wrong
  // like 404 (page not found) or 500 (server broke)
  if (request.readyState === 4 && request.status !== 200) {
    console.log("Failed to fetch");
  }
});

// open() gets the request ready : which method and which address
// "GET" means we only want to READ/fetch data, not send any
request.open("GET", url);
// send() actually fires the request off to the server
// JS does NOT stop here and wait. It moves on, and our listener above
// gets called later when the answer comes back.
request.send();

// the 5 stages of readyState :
// 0 = unsent    -> request object made, open() not called yet
// 1 = open      -> open() has been called
// 2 = send      -> send() called and the server has sent back the headers
// 3 = download  -> the data is still coming in, bit by bit
// 4 = completed -> everything is done (could be success or failure, check status)
