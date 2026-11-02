import express from "express";
const app = express();

const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.get(`/`, (req, res) => {
    res.sendFile(process.cwd() + `/public/index.html`);
});
app.get(`/compose`, (req, res) => {
    res.sendFile(process.cwd() + `/public/compose.html`);
});
app.post(`/compose`, (req, res) => {
    console.log(req.body);
    res.send(`Form submitted.`);
});
app.get(`/about`, (req, res) => {
    res.sendFile(process.cwd() + `/public/about.html`);
});

app.listen(PORT, () => console.log(`Listening on port ${PORT}.`));
