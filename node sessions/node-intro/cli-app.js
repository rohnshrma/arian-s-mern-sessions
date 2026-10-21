import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { json } from "node:stream/consumers";

const FILE = path.join(import.meta.dirname, "notes.json");

const [command, ...words] = process.argv.slice(2);
const text = words.join(" ");

async function load() {
  try {
    return JSON.parse(await readFile(FILE, "utf-8"));
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

const save = (notes) => writeFile(FILE, JSON.stringify(notes, null, 2));

const notes = await load();

const index = Number(text) - 1;

switch (command) {
  case "add":
    if (!text) {
      console.log("Write something after 'add'");
      break;
    }
    notes.push({ id: Date.now(), text, done: false });
    await save(notes);
    console.log("Saved :", text);
    break;

  case "list":
    if (notes.length === 0) console.log("No Notes Yet!");
    notes.forEach((n, i) =>
      console.log(`${i + 1}. [${n.done ? "x" : " "}] ${n.text}`),
    );
    break;

  case "done":
    if (!notes[index]) {
      console.log("No note with that number");
      break;
    }
    notes[index].done = true;
    await save(notes);
    console.log("Done:", notes[index].text);
    break;

  case "remove":
    if (!notes[index]) {
      console.log("No note with that number");
      break;
    }
    const [removed] = notes.splice(index, 1);
    await save(notes);
    console.log("Removed:", removed.text);
    break;
}
