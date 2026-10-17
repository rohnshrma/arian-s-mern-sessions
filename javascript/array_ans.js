let txt = `hello world`;
txt = txt.replaceAll(` `, ``);

let obj = {};

for (const char of txt) {
    obj[char] = (obj[char] ?? 0) + 1;
}

console.log(obj);
