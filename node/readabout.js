const fs = require(`fs`);

const data = fs.readFileSync(`aboutme.txt`, `utf-8`);

console.log(data);
