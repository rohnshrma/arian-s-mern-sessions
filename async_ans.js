const url = "https://dummyjson.com/products?limit=20";
const request = new XMLHttpRequest();

request.addEventListener(`readystatechange`, () => {
    if (request.readyState === 4 && request.status === 200) {
        items = JSON.parse(request.responseText)?.products;
    }
    if (request.readyState === 4 && request.status !== 200) {
        items = backupItems;
        console.log("Could not load products, using backup list.");
    }
});

request.open("GET", url);
request.send();

function fetch(url, method) {
    return new Promise((resolve, reject) => {
        if (request.readyState === 4 && request.status === 200) resolve();
        else if (request.readyState === 4 && request.status !== 200) reject();
    });
}
