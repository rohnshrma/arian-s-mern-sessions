import { readFile, writeFile } from "node:fs/promises";
const FILE = "leads.json";

async function loadLeads() {
  try {
    const text = await readFile(FILE, "utf-8");
    return JSON.parse(text); // text => array of objects
  } catch (err) {
    if (err.code === "ENOENT") return [];
  }
}

async function saveLeads(leads) {
  await writeFile(FILE, JSON.stringify(leads, null, 2));
}

const leads = await loadLeads();
leads.push({
  name: "karan",
  phone: "8767876567",
  course: "Data Analytics",
  at: new Date().toISOString(),
});
await saveLeads(leads);
console.log(`total leads : ${leads.length}`);
