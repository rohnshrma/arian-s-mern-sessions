const url = "https://v2.jokeapi.dev/joke/Any?type=single";

function sendRequest(url) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();

    request.addEventListener("readystatechange", () => {
      if (request.readyState === 4 && request.status === 200)
        resolve(JSON.parse(request.responseText));
      if (request.readyState === 4 && request.status !== 200)
        reject("Failed to fetch");
    });

    request.open("GET", url);
    request.send();
  });
}

async function handleRequest(url) {
  try {
    const response = await sendRequest(url);
    console.log(response);
  } catch (err) {
    console.log(err);
  }
}

handleRequest(url);
handleRequest(url);
handleRequest(url);
handleRequest(url);
handleRequest(url);
handleRequest(url);
