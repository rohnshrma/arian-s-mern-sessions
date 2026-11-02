const API = "/api/students";
const form = document.querySelector("#student-form");
const list = document.querySelector("#student-list");
const message = document.querySelector("#message");
const submitBtn = document.querySelector("#submit-btn");
const cancelBtn = document.querySelector("#cancel-btn");

let editingId = null;

async function api(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? data.errors.join(", "));
  return data;
}

function show(txt, isError = false) {
  message.textContent = text;
  message.className = isError ? "error" : "";
}

async function loadStudents() {
  const students = await api(API);
  list.replaceChildren(...students.map(renderRow));
}

function renderRow(student) {
  const row = document.createElement("tr");
  for (const value of [
    student.name,
    student.email,
    student.course,
    `$${student.fee ?? 0}`,
  ]) {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.append(cell);
  }

  const actions = document.createElement("td");
  actions.append(
    makeButton("Edit", () => startEdit(student)),
    makeButton("Delete", () => deleteStudent(student)),
  );

  row.append(actions);
  return row;
}

function makeButton(label, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = label;
  btn.addEventListener("click", onClick);
  return btn;
}

function startEdit(student) {
  editingId = student.id;

  for (const key of ["name", "email", "course", "fee"]) {
    form.elements.namedItem(key).value = student[key] ?? "";
  }

  submitBtn.textContent = "Save changes";
  cancelBtn.hidden = false;
}

function resetForm() {
  editingId = null;
  form.reset();
  submitBtn.textContent = "Add student";
  cancelBtn.hidden = true;
}

async function deleteStudent(student) {
  try {
    await api(`${API}/${student.id}`, { method: "DELETE" });
    show(`Removed ${student.name}`);
    await loadStudents();
  } catch (err) {
    show(err.message, true);
  }
}

form.addEventListener("submit", async (e) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.fee = Number(data.fee) || 0;
  try {
    if (editingId) {
      await api(`${API}/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
      show("Student Updated");
    } else {
      await api(API, { method: "POST", body: JSON.stringify(data) });
      show("Student added");
    }
    resetForm();
    await loadStudents();
  } catch (err) {
    show(err.message, true);
  }
});

cancelBtn.addEventListener("click", resetForm);

loadStudents().catch((err) => show(err.message, true));
