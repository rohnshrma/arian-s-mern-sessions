// import { readFile } from "fs/promises";

// const c = await readFile("notes.txt", "utf-8");
// console.log(c.length);

// console.log(c);

// import { stat, rename, copyFile, unlink, access } from "node:fs/promises";
// import { existsSync } from "node:fs";

// console.log(existsSync("message.txt")); //  true / false

// try {
//   await access("notes.txt");
//   console.log("Found");
// } catch {
//   console.log("Missing");
// }

// const info = await stat("./notes.txt");

// console.log(info.size, "bytes");
// console.log(info.isFile(), info.isDirectory());
// console.log("Last Changed: ", info.mtime);

// await copyFile("notes.txt", "notes-backup.txt");
// await rename("notes-backup.txt", "old-notes.txt");
// await unlink("old-notes.txt");

//folders
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

// await mkdir("./uploads/2026/october", { recursive: true });
// await writeFile("./uploads/2026/october/a.txt", "one");
// await writeFile("./uploads/2026/october/b.txt", "two");

// const names = await readdir("./uploads/2026/october");
// console.log(names);

// const entries = await readdir("uploads/2026/october", { withFileTypes: true });
// for (const entry of entries) {
//   console.log(entry.name, entry.isDirectory() ? "(folder)" : "(file)");
// }

// const csvs = names.filter((n) => path.extname(n) === ".csv");
// console.log(csvs);

await rm("./uploads", { recursive: true, force: true });
