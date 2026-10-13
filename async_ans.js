// const url = "https://dummyjson.com/products?limit=20";

function sendRequest(url, method) {
    return new Promise((resolve, reject) => {
        const request = new XMLHttpRequest();
        request.addEventListener(`readystatechange`, () => {
            if (request.readyState === 4 && request.status === 200)
                resolve(JSON.parse(request.responseText));
            if (request.readyState === 4 && request.status !== 200)
                reject(`Failed to fetch.`);
        });
        request.open(method, url);
        request.send();
    });
}

sendRequest(url)
    .then((data) => console.log(data))
    .catch((err) => console.log(err));
