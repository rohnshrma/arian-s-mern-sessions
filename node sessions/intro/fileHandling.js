// const fs = require("fs");
const fs = require("fs/promises");

// fs.writeFileSync("./student.txt", "Name : Rohan");
// console.log("File Created");

// const data = fs.readFileSync("./student.txt", "utf-8");
// console.log(data);

// fs.appendFileSync("./student.txt", "\nCourse : MERN");
// fs.appendFileSync("./student.txt", "\nCity : GURUGRAM");

// if (fs.existsSync("./student.txt")) {
//   console.log("File exists");
// } else {
//   console.log("File Not Found");
// }

// fs.renameSync("student.txt", "rohan.txt");

// fs.unlinkSync("rohan.txt");

// fs.mkdirSync("notes");
// fs.writeFileSync("./notes/day1.txt", "learned node basics");
// console.log(fs.readdirSync("notes"));

// fs.rmSync("notes", { recursive: true });

// try {
//   const data = fs.readFileSync("missing.txt", "utf-8");
//   console.log(data);
// } catch (err) {
//   console.log("Could not read the file : ", err.message);
// }

// console.log("1. Start");
// fs.readFile("notes.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.log("Error : ", err.message);
//     return;
//   }
//   console.log("3. File Says :", data);
// });

// console.log("2. End");
