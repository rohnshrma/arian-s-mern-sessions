const url = "https://v2.jokeapi.dev/joke/Any?type=single";

function sendRequest(url, cb) {
  const request = new XMLHttpRequest();

  request.addEventListener("readystatechange", (e) => {
    if (request.readyState === 4 && request.status === 200) {
      cb(null, JSON.parse(request.responseText).joke);
    }
    if (request.readyState === 4 && request.status !== 200) {
      cb("failed to fetch", null);
    }
  });

  request.open("GET", url);
  request.send();
}

sendRequest(url, (err, data) => {
  if (!err) {
    console.log(data);
    sendRequest(url, (err, data) => {
      if (!err) {
        console.log(data);
        sendRequest(url, (err, data) => {
          if (!err) {
            console.log(data);

            return;
          }
          console.log(err);
        });
        return;
      }
      console.log(err);
    });

    return;
  }
  console.log(err);
});
