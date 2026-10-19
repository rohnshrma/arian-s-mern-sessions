import { EventEmitter } from "node:events";

const office = new EventEmitter();

office.on("admission", (student) =>
  console.log(`Welcome email sent to ${student.name}`),
);
office.on("admission", (student) =>
  console.log(`${student.name} added to the ${student.course} whatsapp group`),
);

office.once("admission", () => console.log(`First admission of the month`));

office.emit("admission", { name: "arian", course: "Mern" });

office.emit("admission", { name: "rohan", course: "python" });
