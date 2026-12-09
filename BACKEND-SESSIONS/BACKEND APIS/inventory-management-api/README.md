# Inventory Management API

This is a practice project for our backend sessions. The idea is simple — we will
build one proper Inventory Management API, step by step, milestone by milestone,
using Node.js, Express and MongoDB.

Kindly note one thing before starting: **this folder contains only the steps, not
the solutions.** No code is given anywhere in these documents. Each milestone
tells you *what* has to be built and *in which order*, and you have to write the
code yourself. Only then the learning will happen properly.

## What we are building

A small warehouse/shop ke liye backend, which keeps track of:

- products (items lying in the inventory)
- the categories and suppliers those products belong to
- the users who are allowed to manage all this
- the stock movements (kitna aaya, kitna gaya)

By the end of the third milestone, you should be having one complete,
authenticated, relational REST API which you can demo in Postman.

## Milestones

| # | Milestone | File | What you will learn |
|---|-----------|------|---------------------|
| 1 | Inventory CRUD | [docs/milestone-1-inventory-crud.md](docs/milestone-1-inventory-crud.md) | Project setup, Express routing, Mongoose model, full CRUD, validation, error handling |
| 2 | Authentication & Authorisation | [docs/milestone-2-auth.md](docs/milestone-2-auth.md) | Registration, login, password hashing, JWT, protected routes, roles |
| 3 | Relations | [docs/milestone-3-relations.md](docs/milestone-3-relations.md) | References between collections, populate, nested routes, stock movement history, reports |

Please do them strictly in this order. Milestone 2 assumes Milestone 1 is
finished and tested, and Milestone 3 assumes both of the earlier ones are done.

## Ground rules for this project

1. One milestone, one branch (or at least one commit series). Do not mix.
2. Test every single endpoint in Postman before moving ahead. "Code likh diya"
   is not the same thing as "endpoint working hai".
3. No secrets in the repository. Everything sensitive goes in `.env`, and `.env`
   goes inside `.gitignore`.
4. Keep the folder structure clean and the same as what we follow in class —
   routes, controllers, models, middlewares, config.
5. Status codes have to be correct. 200, 201, 400, 401, 403, 404, 500 — each one
   has its own meaning, kindly use them accordingly.
6. Error messages should be in plain English and should never expose internal
   details like stack traces or database errors to the client.

## What is already given to you

Only two files are kept ready in this folder, nothing else:

- `package.json` — the name, the engines and the `start` / `dev` scripts are
  already written. The `dependencies` and `devDependencies` are **deliberately
  left empty**, because installing the correct packages is part of Step 1 of
  Milestone 1. Once you install them with npm, these sections will fill up on
  their own.
- `.gitignore` — `node_modules`, `.env` and the usual log, cache and OS files
  are already listed, so that you do not push them by mistake on day one.

Do note that no `type` field is kept in `package.json`. If you decide to go with
ES modules (`import` / `export`), then kindly add `"type": "module"` yourself. If
you are going with CommonJS (`require`), leave it as it is. Whichever you pick,
stick to it throughout the project.

Everything else — `server.js`, the models, routes, controllers, middlewares and
the `.env` file — has to be created by you as the milestones proceed.

## Suggested folder structure

Make the folders as you need them, not all on day one:

```
inventory-management-api/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── utils/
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
wise, and share the repository link. Checklist at the end of each document will
be used for evaluation.

All the best. Do the work honestly, and kindly do not copy from anyone's repo —
the whole point is the practice, not the final folder.
