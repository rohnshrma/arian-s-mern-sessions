import express from "express";
import { readFile, writeFile } from "node:fs/promises";
import morgan from "morgan";
import methodOverride from "method-override";
const app = express();

const PORT = 5500;

const DATA_FILE = new URL(`./books.json`, import.meta.url);

async function loadBooks() {
    try {
        const data = await readFile(DATA_FILE, `utf-8`);
        return JSON.parse(data);
    } catch (err) {
        if (err.code === `ENOENT`) return [];
        throw err;
    }
}

async function saveBooks() {
    await writeFile(DATA_FILE, JSON.stringify(books, null, 2));
}

let books = await loadBooks();

// app.use((req, res, next) => {
//     const now = new Date();
//     console.log(
//         `[${now.getHours().toString().padStart(2, `0`)}:${now.getMinutes().toString().padStart(2, `0`)}:${now.getSeconds().toString().padStart(2, `0`)}]`,
//         req.method,
//         req.url,
//     );
//     next();
// });

app.use(express.static(`public`));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.set(`view engine`, `ejs`);
app.use(methodOverride(`_method`));

app.route("/").get((req, res) => {
    res.sendFile(process.cwd() + "/public/index.html");
});
app.route("/about").get((req, res) => {
    res.sendFile(process.cwd() + "/public/about.html");
});
app.route("/contact")
    .get((req, res) => {
        res.sendFile(process.cwd() + "/public/contact.html");
    })
    .post((req, res) => {
        console.log(req.body);
        if (req.body.title.trim() === `` || req.body.msg.trim() === ``) {
            res.status(400).send(`Name and message are required.`);
        } else {
            res.send(`Thank you, ${req.body.title}.`);
        }
    });

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}.`);
});
