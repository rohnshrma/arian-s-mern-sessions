import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { write } from "node:fs";

const DATA_DIR = path.join(import.meta.dirname, "..", "data");
const DATA_FILE = path.join(DATA_DIR, "students.json");

async function loadAll() {
  try {
    const text = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(text);
  } catch (err) {
    if (err.code === "ENOENT") return []; // no file yet = no students yet
    throw err;
  }
}

// read all : findAll

// read one (null if not found) : findById
// create adding a new student
// update
// delete

export async function getAll() {
  const allStudents = await loadAll();
  return allStudents;
}

// save the whole list back to the file
export async function saveAll(students) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(students, null, 2));
}

// read all
export async function findAll() {
  return loadAll();
}

export async function findById(id) {
  const allStudents = await loadAll();
  return allStudents.find((s) => s.id === id) ?? null;
}

export async function create(data) {
  const students = await loadAll();

  const student = {
    id: randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
  };
  students.push(student);
  await saveAll(students);
  return student;
}

export async function update(id, changes) {
  const students = await loadAll();
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) return null;

  students[index] = {
    ...students[index],
    ...changes,
    updatedAt: new Date().toISOString(),
  };

  await saveAll(students);
  return students[index];
}

export async function remove(id) {
  const students = await loadAll();

  const remaining = students.filter((s) => s.id !== id);
  if (remaining.length === students.length) return false;
  await saveAll(remaining);
  return true;
}
