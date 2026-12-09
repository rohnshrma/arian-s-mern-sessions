# Inventory Management API

This is a practice project for our backend sessions. The idea is simple — we will
build one proper Inventory Management API, step by step, milestone by milestone,
using exactly the same things we have already done in class.

Kindly note one thing before starting: **this folder contains only the steps, not
the solutions.** No code is given anywhere in these documents. Each milestone
tells you *what* has to be built and *in which order*, and you have to write the
code yourself. Only then the learning will happen properly.

## Nothing new, nothing fancy

This project deliberately uses **only** what we have already covered in the TDL
and auth sessions. If something is not in the list below, then it is not needed
in this project. Do not go and search for new packages.

**The only packages for this project:**

| Package | Why |
|---------|-----|
| `express` | the server and the routing |
| `mongoose` | the models and the queries |
| `dotenv` | reading the `.env` file |
| `morgan` | request logging in the console |
| `bcryptjs` | hashing the password |
| `jsonwebtoken` | creating and verifying the token |
| `nodemon` | dev dependency, restarts the server on save |

**The only patterns for this project** — all of these you have already written
in the TDL project:

- ES modules (`import` / `export`), with `"type": "module"` in `package.json`
- `config()` from dotenv at the top of `server.js`
- `app.use(morgan("dev"))` and `app.use(express.json())`
- `connectDB()` in `config/db.js`, with try/catch and `process.exit(1)`
- Mongoose schema options we know — `required`, `minlength`, `unique`,
  `lowercase`, `trim`, `enum`, `default`, and `{ timestamps: true }`
- `mongoose.Schema.Types.ObjectId` with `ref`, for joining two collections
- `Router()` with `router.route("/").get().post()` style chaining
- One `try/catch` inside every controller function
- The same response shape everywhere — `{ data, status, message }`
- `res.status(...)` with the correct code — 200, 201, 400, 401, 403, 404, 409
- The `protect` middleware reading the `Bearer` token from
  `req.headers.authorization`, then `jwt.verify`, then `findById`, then
  `req.user = user`
- `bcrypt.hash` and `bcrypt.compare` inside the controller
- `jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })`
- Only the four methods we have used — GET, POST, PUT, DELETE. No PATCH.
- Queries we know — `find`, `findOne`, `findById`, `create`, `findByIdAndDelete`,
  and the `findOne` → change the field → `save()` pattern

**Things we are NOT doing in this project** (these will come in later sessions,
kindly do not attempt them here): aggregation pipelines, transactions and
sessions, `select: false`, pre-save hooks, schema methods and statics, custom
index declarations, rate limiting, helmet, CORS, refresh tokens, and any kind of
validation library.

There is exactly **one** new Mongoose thing in this whole project, and that is
`populate()` in Milestone 3. It is a part of Mongoose itself, no installation is
needed, and it is explained wherever it is required.

## What we are building

A small warehouse/shop ke liye backend, which keeps track of:

- products (items lying in the inventory)
- the categories and suppliers those products belong to
- the users who are allowed to manage all this
- the stock movements (kitna aaya, kitna gaya)

By the end of the third milestone, you should be having one complete,
authenticated, relational REST API which you can demo in Postman.

## Milestones

| # | Milestone | File | What you will practise |
|---|-----------|------|------------------------|
| 1 | Inventory CRUD | [docs/milestone-1-inventory-crud.md](docs/milestone-1-inventory-crud.md) | Project setup, Express routing, Mongoose model, full CRUD, validation, correct status codes |
| 2 | Authentication | [docs/milestone-2-auth.md](docs/milestone-2-auth.md) | Registration, login, bcrypt, JWT, the protect middleware, one admin-only middleware |
| 3 | Relations | [docs/milestone-3-relations.md](docs/milestone-3-relations.md) | ObjectId references, populate, nested routes, stock movement history, simple reports |

Please do them strictly in this order. Milestone 2 assumes Milestone 1 is
finished and tested, and Milestone 3 assumes both of the earlier ones are done.

## Ground rules for this project

1. One milestone at a time. Do not mix.
2. Test every single endpoint in Postman before moving ahead. "Code likh diya"
   is not the same thing as "endpoint working hai".
3. No secrets in the repository. Everything sensitive goes in `.env`, and `.env`
   is already inside `.gitignore`.
4. Keep the folder structure exactly like the TDL project — `config`,
   `controllers`, `middlewares`, `models`, `routes`.
5. Status codes have to be correct. Each one has its own meaning, kindly use
   them accordingly.
6. Error messages should be in plain English, same style as the TDL project.

## What is already given to you

Only two files are kept ready in this folder, nothing else:

- `package.json` — the name, `"type": "module"` and the `start` / `dev` scripts
  are already written, same as the TDL project. The `dependencies` and
  `devDependencies` are **deliberately left empty**, because installing the
  correct packages is part of Step 1 of Milestone 1. Once you install them with
  npm, these sections will fill up on their own.
- `.gitignore` — `node_modules`, `.env` and the usual log and OS files are
  already listed, so that you do not push them by mistake on day one.

Everything else — `server.js`, the models, routes, controllers, middlewares and
the `.env` file — has to be created by you as the milestones proceed.

## Folder structure

Make the folders as you need them, not all on day one:

```
inventory-management-api/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Definition of "done"

A milestone is to be treated as complete only when all of the below are true:

- Every endpoint mentioned in that milestone is working in Postman.
- Wrong input gives a proper 4xx response, not a 500 and not a crash.
- The server does not crash on any of the test cases listed in that document.
- The code is committed and pushed.
- You are able to explain each file's purpose in your own words.

## Submission

Record a short screen recording of your Postman collection running, milestone
wise, and share the repository link. The checklist at the end of each document
will be used for evaluation.

All the best. Do the work honestly, and kindly do not copy from anyone's repo —
the whole point is the practice, not the final folder.
