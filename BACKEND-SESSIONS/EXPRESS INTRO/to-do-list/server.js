import express from "express";
const app = express();

const PORT = 5500;

app.use((req, res, next) => {
  console.log(req.url);
  next();
});

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
// app.get("/", (req, res) => {
//   console.log("Home route request incoming");
//   res.sendFile(process.cwd() + "/public/index.html");
// });

app.route("/").get((req, res) => {
  res.sendFile(process.cwd() + "/public/index.html");
});
app.route("/about").get((req, res) => {
  res.sendFile(process.cwd() + "/public/about.html");
});
app
  .route("/compose")
  .get((req, res) => {
    res.sendFile(process.cwd() + "/public/compose.html");
  })
  .post((req, res) => {
    console.log(req.body);
    res.send("Form submitted");
  });

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => console.log("Server started on port ", PORT));
