// ASYNC / AWAIT
// .then().then().catch() works, but it still doesn't read like normal code.
// async/await lets us write async code that LOOKS like normal top-to-bottom code.
// async -> put it before a function, and that function always gives back a promise
// await -> put it before a promise, and JS pauses THIS function until the answer comes
//          (only this function waits, the rest of the page keeps working)
// await can only be used inside an async function.

// free API that sends back one random joke in one line
const url = "https://v2.jokeapi.dev/joke/Any?type=single";

// the same promise-based helper from sendReq.js
function sendRequest(url) {
  // hand back a promise that will finish when the request does
  return new Promise((resolve, reject) => {
    // make the request object
    const request = new XMLHttpRequest();

    // listen to each stage of the request
    request.addEventListener("readystatechange", () => {
      // done and OK -> resolve with the parsed object
      if (request.readyState === 4 && request.status === 200)
        resolve(JSON.parse(request.responseText));
      // done but failed -> reject with a message
      if (request.readyState === 4 && request.status !== 200)
        reject("Failed to fetch");
    });

    // get it ready to read data
    request.open("GET", url);
    // send it
    request.send();
  });
}

// "async" in front means we're allowed to use "await" inside this function
async function handleRequest(url) {
  // try = "try running this code"
  // if anything inside fails (a reject), JS jumps straight to catch
  try {
    // wait here until sendRequest finishes
    // whatever went into resolve() lands in "response"
    // no .then needed, it's just like a normal variable
    const response = await sendRequest(url);
    // print the joke object
    console.log(response);
  } catch (err) {
    // whatever went into reject() lands here as err
    console.log(err);
  }
}

// call it 6 times. Each call waits for its OWN request only,
// so all 6 go out together and print whenever each one is ready.
handleRequest(url);
handleRequest(url);
handleRequest(url);
handleRequest(url);
handleRequest(url);
handleRequest(url);

// the full journey we took today :
// callback      -> works, but nesting turns into callback hell
// promise       -> resolve / reject, and .then / .catch, flat and clean
// fetch         -> built-in request that already gives a promise
// async / await -> same promises, but reads like normal code, with try / catch for errors
