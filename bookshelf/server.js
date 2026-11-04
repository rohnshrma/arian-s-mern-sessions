import express from "express";
import { readFile, writeFile } from "node:fs/promises";
import morgan from "morgan";
import methodOverride from "method-override";
import { v4 as uuidv4 } from "uuid";
const app = express();

const PORT = 5500;

const DATA_FILE = new URL(`./books.json`, import.meta.url);

const VALID_STATUSES = [`to-read`, `reading`, `finished`];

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

app.use(morgan("dev"));
app.use((req, res, next) => {
    const now = new Date();
    console.log(
        `[${now.getHours().toString().padStart(2, `0`)}:${now.getMinutes().toString().padStart(2, `0`)}:${now.getSeconds().toString().padStart(2, `0`)}]`,
        req.method,
        req.url,
    );
    next();
});

app.use(express.static(`public`));
app.use(express.urlencoded({ extended: true }));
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
        if (req.body.title?.trim() === `` || req.body.msg?.trim() === ``) {
            res.status(400).send(`Name and message are required.`);
        } else {
            res.send(`Thank you, ${req.body.title}.`);
        }
    });
app.route(`/shelf`)
    .get((req, res) => {
        res.render(`shelf`, {
            title: `My Book Shelf`,
            books,
        });
    })
    .post(async (req, res) => {
        const title = req.body.title?.trim();
        const author = req.body.author?.trim();
        let status = req.body.status?.trim();
        if (title && author && status) {
            books.push({ id: uuidv4(), title, author, status: `to-read` });
        }
        await saveBooks();
        res.redirect(`/shelf`);
    });

app.route(`/shelf/:id`)
    .delete(async (req, res) => {
        books = books.filter((book) => book.id !== req.params.id);
        await saveBooks();
        res.redirect(`/shelf`);
    })
    .put(async (req, res) => {
        const id = req.params.id;
        const title = req.body.title?.trim();
        const author = req.body.author?.trim();
        let status = req.body.status?.trim();

        const existing = books.find((book) => book.id === id);
        if (!existing) {
            return res.status(404).send(`Book not found.`);
        }

        // invalid or missing status: keep the old one
        if (!VALID_STATUSES.includes(status)) {
            status = existing.status;
        }

        if (title && author) {
            books = books.map((book) =>
                book.id === id ? { ...book, status, title, author } : book,
            );
        }

        await saveBooks();
        res.redirect(`/shelf`);
    });

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}.`);
});
