import { createReadStream, createWriteStream } from "node:fs";
import { writeFile } from "fs/promises";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";
import { createInterface } from "node:readline";

// const rows = ["name,course,fee"];
// for (let i = 1; i <= 100000; i++) {
//   rows.push(`Student${i},${i % 2 === 0 ? "Mern" : "Data Analytics"},15000`);
// }
// await writeFile("students.csv", rows.join("\n"));

await pipeline(
  createReadStream("students.csv"), // tap
  createGzip(), // filter(compress)
  createWriteStream("students.csv.gz"), // bucket
);

console.log("Compressed");

const lines = createInterface({
  input: createReadStream("students.csv"),
  crlfDelay: Infinity,
});

let mern = 0;

for await (const line of lines) {
  if (line.includes("Mern")) mern++;
}

console.log("Mern Students : ", mern);
