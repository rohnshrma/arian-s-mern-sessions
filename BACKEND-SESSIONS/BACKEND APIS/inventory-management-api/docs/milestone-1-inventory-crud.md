# Milestone 1 — Inventory CRUD

**Goal:** by the end of this milestone, one person should be able to add a
product, see all products, see one product, update it and delete it — all
through the API, with proper validation and proper status codes.

**Estimated effort:** 2 to 3 sessions.

**Pre-requisites:** Node.js and npm installed, MongoDB Atlas account ready (or
local MongoDB running), Postman installed, and the TDL project revised once.

> Reminder: steps are given, solutions are not. Kindly attempt each step
> yourself and only then look at the hints section at the bottom.
>
> This whole milestone uses only four packages — express, mongoose, dotenv and
> morgan — plus nodemon for development. Exactly what we used in TDL. Nothing
> else is to be installed.

---

## Step 1 — Project setup

1. Open this folder in the terminal.
2. `package.json` is already given to you, with the scripts and
   `"type": "module"` already set. So no need to run `npm init` again.
3. Install the four dependencies — `express`, `mongoose`, `dotenv` and `morgan`.
4. Install `nodemon` as a development dependency.
5. Open `package.json` once after installing and confirm that all five names are
   now showing there with their versions.
6. Since `"type": "module"` is set, you will write `import` and `export`
   everywhere, and every local file import must end with `.js` — exactly like
   the TDL project. Kindly do not use `require` anywhere.

**Checkpoint:** `npm install` runs without any error and `node_modules` is not
showing in `git status`.

---

## Step 2 — The server file

1. Create `server.js` in the root.
2. Import express and create the app instance.
3. Call `config()` from dotenv near the top, before anything reads
   `process.env`. Order matters here.
4. Add the two middlewares we always add — `morgan("dev")` for logging and
   `express.json()` for parsing the JSON body. Without the second one,
   `req.body` will be `undefined` and you will waste one hour wondering why.
5. Read the port from `process.env.PORT` and keep a fallback like 5500 in case
   the variable is missing.
6. Start listening on that port and print one clear message in the console
   saying which port the server has started on.
7. Create one test route on `/` which simply replies with a small message, only
   to confirm the server is alive.

**Checkpoint:** run `npm run dev`, hit the base URL in Postman, and you should
be getting your test message. The morgan log line should also appear in the
terminal.

---

## Step 3 — Environment variables

1. Create a `.env` file in the root.
2. Keep two keys in it for now — `PORT` and `MONGO_URI`.
3. Create a `.env.example` file having the same two keys with empty values, and
   this one you *can* commit. This tells the next person which variables are
   required.

**Checkpoint:** print the port value once, confirm it is coming correctly, then
remove that print.

---

## Step 4 — Database connection

1. Make a `config` folder and inside it one file named `db.js`.
2. Write one async function which connects to MongoDB using `mongoose.connect`
   and the URI from the environment. Export it as the default export.
3. Handle both the cases, same as TDL — on success, print the connected host; on
   failure, print the error and call `process.exit(1)`. A server running without
   a database is of no use to anybody.
4. Call this function from `server.js` before starting the listener.

**Checkpoint:** put a wrong password deliberately in the URI, confirm your error
message prints and the process exits. Then correct it back.

---

## Step 5 — The Product model

Make a `models` folder and create the Product schema inside it. Use only the
schema options we have already used in TDL.

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | required, trim, minlength 2 |
| `sku` | String | required, unique, uppercase, trim |
| `description` | String | not required |
| `quantity` | Number | required, default 0, minimum 0 |
| `price` | Number | required, minimum 0 |
| `unit` | String | enum — piece, kg, litre, box, packet; default piece |
| `lowStockThreshold` | Number | default 5 |
| `isActive` | Boolean | default true |

Additional points:

1. Pass `{ timestamps: true }` as the second argument of the schema, so that
   `createdAt` and `updatedAt` come automatically. Do not maintain them
   manually.
2. Register the model with `mongoose.model` and export it as the default export,
   same style as `models/task.js` in TDL.
3. Think once about `sku` — why have we kept it unique, and what status code
   should go to the client when a duplicate SKU is sent? Note down your answer.

**Checkpoint:** insert one document from Postman later, or from Atlas now, and
confirm the defaults and `createdAt` are coming on their own.

---

## Step 6 — Routes and controllers

Keep the routing and the logic in separate files, exactly like TDL. The route
file only maps the URL to the controller function, nothing else.

1. Create `routes/productRoutes.js` using `Router()` from express.
2. Create `controllers/productControllers.js` and export one named function per
   operation.
3. Use the chained style we follow in class —
   `router.route("/").get(...).post(...)` and
   `router.route("/:id").get(...).put(...).delete(...)`.
4. Mount the router in `server.js` under `/api/products`.
5. Build these five endpoints:

| Method | Endpoint | Purpose | Success code |
|--------|----------|---------|--------------|
| POST | `/api/products` | Create a new product | 201 |
| GET | `/api/products` | Get the list of all products | 200 |
| GET | `/api/products/:id` | Get one product by its id | 200 |
| PUT | `/api/products/:id` | Update a product | 200 |
| DELETE | `/api/products/:id` | Delete a product | 200 |

6. For the update, follow the same pattern as `UPDATE_TASK` in TDL — first
   `findOne` or `findById`, then if not found send 404, then change the fields,
   then `save()`.
7. Keep the response shape the same in every single function —
   `{ data, status, message }`, exactly like TDL. Decide it once and follow it
   everywhere. Frontend team will thank you later.

**Checkpoint:** all five endpoints tested in Postman with correct data.

---

## Step 7 — Validation and error handling

We are following the same approach as TDL — one `try/catch` inside every
controller function. No central error middleware in this project, that will come
in a later session.

Handle these situations in the respective functions:

1. Required field missing or empty after trimming → 400 with a clear message.
   Check it yourself before touching the database, same as the title check in
   `ADD_TASK`.
2. Quantity or price coming as a negative number → 400.
3. Id is valid but no such document exists → 404.
4. Id in the URL is a wrong format → this throws from Mongoose, so your
   `catch` block must send 400 with a readable message, not crash the server.
5. Duplicate SKU → 409 with a message saying this SKU already exists. Check with
   a `findOne` before creating, same as the existing-user check in `REGISTER`.
6. In the `catch` block, log the error in the console and send only a short
   message to the client. Never send the whole error object out.

And one important point — kindly make sure that **every** `catch` block of
yours actually sends a response. If a `catch` block is left empty, the request
will keep loading forever and the client will never come to know what went
wrong.

**Checkpoint:** send a request with a missing name, then with a random string as
the id, then with a duplicate SKU. All three should give proper 4xx responses and
the server should still be running.

---

## Step 8 — Filtering, searching and sorting

Now make the list endpoint a little more useful. All of this is done with the
plain `find` and `sort` which we already know — no new package, no aggregation.

1. **Filtering** — read `req.query` and allow filtering by `isActive` and by
   `unit`. Build the filter object conditionally; if the query parameter is not
   sent, that key should not go into the filter at all.
2. **Searching** — allow a partial, case-insensitive search on `name` through
   one query parameter.
3. **Sorting** — allow sorting by `price` or by `createdAt` using `.sort()`,
   in both ascending and descending order.
4. Keep a sensible default — newest first — when no sorting is asked for.
5. **Low stock** — one separate GET endpoint which returns only those products
   whose quantity is less than or equal to 5. Keep it simple; comparing against
   each product's own `lowStockThreshold` needs something we have not covered
   yet, so a fixed number is fine for now.

**Checkpoint:** one single request with a search, a filter and a sort together,
all applied at the same time, should be working.

---

## Step 9 — Stock in and stock out

Two small but important endpoints. We are using PUT, because PATCH we have not
used in any session so far.

| Method | Endpoint | Purpose |
|--------|----------|---------|
| PUT | `/api/products/:id/stock-in` | Increase the quantity by the given amount |
| PUT | `/api/products/:id/stock-out` | Decrease the quantity by the given amount |

Rules to be enforced:

1. The amount must be a number and greater than zero, otherwise 400.
2. Follow the same pattern as the update — `findById`, 404 if not found, change
   the quantity, then `save()`.
3. Stock out should never take the quantity below zero. Reject it with a clear
   message telling how much stock is actually available.

**Checkpoint:** try to take out more stock than available and confirm a proper
400 is coming, with the available quantity in the message.

---

## Step 10 — Clean up and commit

1. Remove the leftover `console.log` statements which were added for debugging.
   Keep only the error logs inside the `catch` blocks.
2. Confirm that no file in the repository contains your database password.
3. Export your Postman collection into the project folder, so that anybody can
   test the API without creating the requests again.
4. Commit with meaningful messages. "final", "final2", "done" are not messages.

---

## Common mistakes to avoid

- Forgetting `express.json()` and then blaming Postman.
- Using `require` in a project where `"type": "module"` is set.
- Forgetting the `.js` extension in a local import.
- Writing all the logic inside the route file itself. Controllers are there for
  a reason.
- Sending 200 for everything, including failures.
- An empty `catch` block, so the request keeps loading forever.
- Not using `await`, and then wondering why the response is empty.
- Writing `new Model.create({...})` instead of `Model.create({...})`. Both the
  words together are wrong, use only one of them.
- Sending the raw Mongoose error object straight to the client.

---

## Hints (kindly see only after attempting)

- For the case-insensitive partial search, look at how a regular expression can
  be passed as the value in a `find` filter.
- For the duplicate SKU, a simple `findOne` before `create` is enough — same as
  the email check you have already written in TDL.
- For the minimum value on a number field, look at the `min` option in the
  Mongoose schema.
- For low stock, revise the `$lte` operator inside a `find` filter.
- For sorting direction, remember that `.sort()` accepts an object with `1` or
  `-1` as the value.

---

## Completion checklist

- [ ] Four dependencies and nodemon installed, nothing extra
- [ ] Server starting on the port from `.env`, with morgan and `express.json()`
- [ ] `config/db.js` connecting, and exiting properly when the URI is wrong
- [ ] Product model with all the fields, enum, defaults and timestamps
- [ ] All five CRUD endpoints working
- [ ] 400 / 404 / 409 cases all handled, and no empty `catch` block anywhere
- [ ] Same `{ data, status, message }` shape in every response
- [ ] Filter, search and sort working together on the list endpoint
- [ ] Low stock endpoint working
- [ ] Stock in and stock out endpoints with proper guards
- [ ] Postman collection exported and committed
- [ ] Code pushed
