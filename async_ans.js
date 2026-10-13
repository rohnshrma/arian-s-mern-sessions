// const url = "https://dummyjson.com/products?limit=20";

function fetch(url, method) {
    const request = new XMLHttpRequest();
    request.open("GET", url);
    request.send();
    return new Promise((resolve, reject) => {
        if (request.readyState === 4 && request.status === 200) resolve();
        else if (request.readyState === 4 && request.status !== 200) reject();
    });
}
