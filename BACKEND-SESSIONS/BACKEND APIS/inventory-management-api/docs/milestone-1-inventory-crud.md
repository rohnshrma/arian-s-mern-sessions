# Milestone 1 — Inventory CRUD

**Goal:** by the end of this milestone, one person should be able to add a
product, see all products, see one product, update it and delete it — all
through the API, with proper validation and proper status codes.

**Estimated effort:** 2 to 3 sessions.

**Pre-requisites:** Node.js and npm installed, MongoDB Atlas account ready (or
local MongoDB running), Postman installed, basic JavaScript revised.

> Reminder: steps are given, solutions are not. Kindly attempt each step
> yourself and only then look at the hints section at the bottom.

---

## Step 1 — Project setup

1. Make a new folder for the project and go inside it in the terminal.
2. Initialise npm so that a `package.json` gets created.
3. Install the runtime dependencies you will need in this milestone —
   the web framework, the ODM for MongoDB, and the package for reading
   environment variables.
4. Install the development dependency which restarts the server automatically
   on file save.
5. In `package.json`, add two scripts — one for starting the server normally and
   one for starting it in watch mode during development.
6. Decide whether you are using CommonJS (`require`) or ES modules (`import`).
   Whatever you choose, be consistent throughout the project. Do not mix both.
7. Create `.gitignore` and put `node_modules` and `.env` inside it, before your
   first commit itself. Many students forget this and then push their password
   to GitHub.

**Checkpoint:** `npm install` runs without any error and `node_modules` is not
showing in `git status`.

---

## Step 2 — The server file

1. Create `server.js` in the root.
2. Create the Express application instance.
3. Add the middleware which parses incoming JSON bodies. Without this,
   `req.body` will be `undefined` and you will waste one hour wondering why.
4. Read the port from the environment variable, and keep a fallback port like
   5000 in case the variable is missing.
5. Start listening on that port and print one clear message in the console
   saying which port the server has started on.
6. Create one test route on `/` which simply replies with a small message, only
   to confirm the server is alive.

**Checkpoint:** open the browser or Postman, hit the base URL, and you should be
getting your test message.

---

## Step 3 — Environment variables

1. Create a `.env` file in the root.
2. Keep two keys in it for now — the port, and the MongoDB connection string.
3. Load the `.env` file at the very top of `server.js`, before anything else
   tries to read those values. Order matters here.
4. Also create a `.env.example` file having the same keys but with empty or
   dummy values, and this one you *can* commit. This tells the next person which
   variables are required.

**Checkpoint:** print the port value from the environment once and confirm it is
coming correctly, then remove that print.

---

## Step 4 — Database connection

1. Make a `config` folder and inside it one file for the database connection.
2. Write one function which connects to MongoDB using the connection string
   from the environment.
3. Handle both the cases — on success, print a message with the host name; on
   failure, print the error and exit the process. A server running without a
   database is of no use to anybody.
4. Call this function from `server.js` before starting the listener.

**Checkpoint:** stop your internet or put a wrong password deliberately, and
confirm that your error message is coming properly and the process is exiting.
Then correct it back.

---

## Step 5 — The Product model

Create a `models` folder and define the Product schema inside it. Fields to be
kept:

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | required, trimmed, minimum 2 characters |
| `sku` | String | required, unique, uppercase, trimmed |
| `description` | String | optional, maximum 500 characters |
| `quantity` | Number | required, default 0, cannot be negative |
| `price` | Number | required, cannot be negative |
| `unit` | String | one of a fixed list — piece, kg, litre, box, packet |
| `lowStockThreshold` | Number | default 5 |
| `isActive` | Boolean | default true |

Additional points:

1. Enable timestamps on the schema so that `createdAt` and `updatedAt` come
   automatically. Do not maintain these manually.
2. Write your own validation messages. The default Mongoose messages are not
   readable for the frontend person.
3. Think once about `sku` — why have we kept it unique, and what response should
   go to the client when a duplicate SKU is sent? Note down your answer.

**Checkpoint:** insert one document directly from Compass or Atlas and confirm
your schema fields and defaults are as expected.

---

## Step 6 — Routes and controllers

Keep the routing and the business logic in separate files. Route file only maps
the URL to the controller function, nothing else.

1. Create a `routes` folder and a route file for products.
2. Create a `controllers` folder and a controller file for products.
3. Mount the product routes in `server.js` under the base path `/api/products`.
4. Build the following five endpoints:

| Method | Endpoint | Purpose | Success code |
|--------|----------|---------|--------------|
| POST | `/api/products` | Create a new product | 201 |
| GET | `/api/products` | Get list of all products | 200 |
| GET | `/api/products/:id` | Get one product by its id | 200 |
| PUT | `/api/products/:id` | Update a product | 200 |
| DELETE | `/api/products/:id` | Delete a product | 200 |

For each one of them, handle these situations:

- Required field missing → 400 with a clear message.
- Id in the URL is not a valid Mongo ObjectId → 400, not 500.
- Id is valid but no such document exists → 404.
- Duplicate SKU on create or update → 409 or 400, with a readable message.
- Anything unexpected → 500, and the actual error only in the server console.

5. Keep your response shape consistent across all the endpoints — for example
   always send a success flag, a message, and the data. Decide the shape once
   and then follow it everywhere. Frontend team will thank you later.

**Checkpoint:** all five endpoints tested in Postman, including the failure
cases listed above.

---

## Step 7 — Validation and reusable error handling

1. Do not repeat the same `try/catch` logic in every controller. Think about how
   you can keep one common place for sending errors.
2. Create a `middlewares` folder and write one error handling middleware which
   is registered at the end of `server.js`, after all the routes.
3. Also add one "route not found" handler, so that a wrong URL gives a proper
   404 JSON response and not an HTML page.
4. Validate the request body before touching the database. Database level
   validation is your second line of defence, not the first.

**Checkpoint:** hit a URL like `/api/produts` (deliberate spelling mistake) and
confirm you are getting a JSON 404 response.

---

## Step 8 — Listing features

Now make the list endpoint behave like a real API:

1. **Filtering** — allow filtering by `isActive`, by `unit`, and by a price
   range using query parameters.
2. **Searching** — allow a partial, case-insensitive search on `name` and on
   `sku` through one query parameter.
3. **Sorting** — allow sorting by `price`, `quantity` or `createdAt`, in both
   ascending and descending order.
4. **Pagination** — accept `page` and `limit`, keep sensible defaults, and along
   with the data also return the total count, current page and total pages.
5. **Low stock** — one separate endpoint which returns only those products whose
   quantity is less than or equal to their `lowStockThreshold`.
6. Sanitise all these query parameters. If somebody sends `limit=100000` or
   `page=-4`, your API should not break.

**Checkpoint:** one single request with search, filter, sort and pagination
together, all applied at the same time, should be working.

---

## Step 9 — Stock adjustment endpoints

Two small but important endpoints:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| PATCH | `/api/products/:id/stock-in` | Increase quantity by the given amount |
| PATCH | `/api/products/:id/stock-out` | Decrease quantity by the given amount |

Rules to be enforced:

1. The amount must be a positive number, otherwise 400.
2. Stock out should never take the quantity below zero. Reject it with a clear
   message telling how much stock is actually available.
3. Think about this question and write your answer in a comment — if two
   requests come at the very same moment, can the quantity go wrong? What is the
   safer way to do an increment in MongoDB?

**Checkpoint:** try to take out more stock than available and confirm a proper
400 is coming, with the available quantity in the message.

---

## Step 10 — Clean up and commit

1. Remove all the leftover `console.log` statements which were added for
   debugging.
2. Confirm that no file in the repository contains your database password.
3. Export your Postman collection into the project folder, so that anybody can
   test the API without creating the requests again.
4. Commit with meaningful messages. "final", "final2", "done" are not messages.

---

## Common mistakes to avoid

- Forgetting the JSON body parser middleware and then blaming Postman.
- Writing all the logic inside the route file itself. Controllers are there for
  a reason.
- Sending 200 for everything, including failures.
- Using `findById` on an invalid id and letting the cast error become a 500.
- Not using `await`, and then wondering why the response is empty.
- Returning the raw Mongoose error object straight to the client.
- Pushing `node_modules` and `.env` to GitHub.

---

## Hints (kindly see only after attempting)

- For the invalid id problem, look up how Mongoose lets you check whether a
  string is a valid ObjectId.
- For the duplicate key problem, look at the error code which MongoDB sends for
  unique constraint violations.
- For "do not repeat try/catch", search for the wrapper function pattern around
  async controllers.
- For pagination, revise `skip` and `limit`, and `countDocuments`.
- For safe increments, revise the `$inc` operator.

---

## Completion checklist

- [ ] Project initialised, scripts added, `.gitignore` in place
- [ ] Server starting on the port from `.env`
- [ ] Database connecting, and failing gracefully when details are wrong
- [ ] Product model with all fields, validations and timestamps
- [ ] All five CRUD endpoints working
- [ ] 400 / 404 / 409 / 500 cases all handled and tested
- [ ] Central error middleware and 404 handler registered
- [ ] Search, filter, sort and pagination working together
- [ ] Low stock endpoint working
- [ ] Stock in and stock out endpoints with proper guards
- [ ] Postman collection exported and committed
- [ ] Code pushed
