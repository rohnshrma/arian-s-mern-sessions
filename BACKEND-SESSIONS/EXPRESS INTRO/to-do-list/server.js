import express from "express";
const app = express();

const PORT = 5500;

app.use((req, res, next) => {
  console.log(req.url);
  next();
});

app.use(express.static("public"));

// app.get("/", (req, res) => {
//   console.log("Home route request incoming");
//   res.sendFile(process.cwd() + "/public/index.html");
// });

app.route("/").get((req, res) => {
  console.log("Home route request incoming");
  res.sendFile(process.cwd() + "/public/index.html");
});
app.route("/about").get((req, res) => {
  console.log("Home route request incoming");
  res.sendFile(process.cwd() + "/public/about.html");
});
app.route("/").get((req, res) => {
  console.log("Home route request incoming");
  res.sendFile(process.cwd() + "/public/index.html");
});

app.listen(PORT, () => console.log("Server started on port ", PORT));
