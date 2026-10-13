// CALLBACKS
// A callback is just a function that we hand over to another function,
// saying "call this back when you're done".
// Like giving your number to a tailor : "call me when the shirt is ready".
// You don't stand in the shop waiting, you go home, and they call you.

// free API that sends back one random joke
// ?type=single means give the joke as one line (not setup + punchline)
const url = "https://v2.jokeapi.dev/joke/Any?type=single";

// our own helper that sends a request to any url
// url -> where to get the data from
// cb  -> the callback, the function to run once the answer comes back
function sendRequest(url, cb) {
  // make a fresh request object (built into the browser)
  const request = new XMLHttpRequest();

  // run this every time the request moves to a new stage (0 to 4)
  // e is the event object, the browser passes it in, we just don't use it here
  request.addEventListener("readystatechange", (e) => {
    // 4 = fully done, 200 = OK. Both true means we got good data
    if (request.readyState === 4 && request.status === 200) {
      // call the callback. By habit the FIRST thing we pass is the error
      // and the SECOND is the data. No error here, so we send null first,
      // then turn the text into an object and pull out only the joke
      cb(null, JSON.parse(request.responseText).joke);
    }
    // done but not OK, something went wrong
    if (request.readyState === 4 && request.status !== 200) {
      // send the error message first and null for the data, because there is no data
      cb("failed to fetch", null);
    }
  });

  // get the request ready : GET means we only want to read data
  request.open("GET", url);
  // fire it off. JS doesn't wait here, it moves on
  request.send();
}

// Now we want 3 jokes, ONE AFTER ANOTHER, in order.
// The only way to do that with callbacks is to ask for the next joke
// INSIDE the callback of the previous one. Watch how it keeps moving right.

// joke 1
sendRequest(url, (err, data) => {
  // !err means "no error", so things went fine
  if (!err) {
    console.log(data);
    // joke 2, asked only after joke 1 has arrived
    sendRequest(url, (err, data) => {
      if (!err) {
        console.log(data);
        // joke 3, asked only after joke 2 has arrived
        sendRequest(url, (err, data) => {
          if (!err) {
            console.log(data);

            // return stops the function here, so the error line below doesn't run
            return;
          }
          // we only get here if joke 3 failed
          console.log(err);
        });
        return;
      }
      // we only get here if joke 2 failed
      console.log(err);
    });

    return;
  }
  // we only get here if joke 1 failed
  console.log(err);
});

// See the shape? It keeps pushing to the right like a sideways triangle.
// That's called CALLBACK HELL (or the pyramid of doom).
// 3 steps is already hard to read, imagine 10.
// Promises (next file) were made to fix exactly this.
