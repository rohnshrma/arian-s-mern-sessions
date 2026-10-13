// PROMISES
// A promise is an object that says "I don't have the answer yet,
// but I PROMISE I'll give you one later, either good news or bad news".
// Like ordering on Amazon : you get an order id right away,
// and later it's either delivered (resolved) or cancelled (rejected).
//
// A promise is always in one of 3 states :
// pending   -> still waiting, no answer yet
// fulfilled -> it worked, resolve() was called
// rejected  -> it failed, reject() was called
// Once it's fulfilled or rejected, it never changes again.

// a function that checks if someone can vote, but takes 4 seconds to answer
// (pretend it's checking with a slow government server)
function checkEligibility(age) {
  // we give back a NEW promise
  // the promise gets a function with two tools inside : resolve and reject
  // resolve -> call this when things went well
  // reject  -> call this when things went wrong
  return new Promise((resolve, reject) => {
    // setTimeout runs the code inside after a wait, 4000 milliseconds = 4 seconds
    setTimeout(() => {
      // 18 or older -> good news, send "Eligible" through resolve
      if (age >= 18) resolve("Eligible");
      // younger -> bad news, send "Not Eligible" through reject
      else reject("Not Eligible");
    }, 4000);
  });
}

// call it with age 21 and wait for the answer
checkEligibility(21)
  // .then runs when the promise is RESOLVED
  // whatever we put inside resolve() shows up here as data
  .then((data) => console.log(data)) // data => resolve
  // .catch runs when the promise is REJECTED
  // whatever we put inside reject() shows up here as err
  .catch((err) => console.log(err)); // err => reject

// try checkEligibility(15) to see the catch part run instead
