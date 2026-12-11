# Phase 1 — Setup and Auth

**Goal:** by the end of this phase, a business should be able to sign up, its
owner and staff should be able to log in, and every piece of data should be
kept separate for each business.

**Estimated effort:** 4 to 5 sessions.

**Pre-requisites:** Node.js and npm installed, MongoDB Atlas account ready,
Postman installed, and the TDL and inventory auth milestone revised once.

> Reminder: steps are given, solutions are not. Kindly attempt each step
> yourself and only then look at the hints section at the bottom.
>
> **Packages for this phase:** `express`, `mongoose`, `dotenv`, `morgan`,
> `cors`, `helmet`, `cookie-parser`, `bcryptjs`, `jsonwebtoken`, `zod`,
> `slugify`, and `nodemon` as a dev dependency. Built-in `crypto` is also used.

---

## Step 0 — Understand before coding

Before writing a single line, write down your answers to these:

1. What is a "tenant"? Why is every business in this project a tenant?
2. Why should the business ID come from the token and never from the request
   body?
3. What is the difference between an access token and a refresh token? Why is
   one short and the other long?
4. Why is the refresh token sent in an HTTP-only cookie and not in the JSON?
5. What is an API key, and how is it different from a login token?
6. Why do we save only the hashed version of tokens and API keys?

---

## Step 1 — Project setup

1. Open this folder in the terminal. `package.json` is already given, so no
   need to run `npm init` again.
2. Initialise a Git repository if you are working outside this repo.
3. Install the Phase 1 dependencies listed at the top of this document.
4. Install `nodemon` as a development dependency.
5. Open `package.json` and confirm all the names are showing with versions.
6. Every local file import must end with `.js`. Kindly do not use `require`
   anywhere.

**Checkpoint:** `npm install` runs without any error and `node_modules` is not
showing in `git status`.

---

## Step 2 — Plan the folder structure

1. Create the folders `config`, `models`, `routes`, `controllers`,
   `middlewares`, `services` and `utils`.
2. Create `app.js` for setting up the express app and its middlewares and
   routes. Export the app from here. No `listen` in this file.
3. Create `server.js` which only connects the database and starts the app.
4. Keeping these two separate is important — in Phase 4 the tests will import
   the app without starting the server.

**Checkpoint:** you can explain in one line what goes in each folder.

---

## Step 3 — Environment variables

1. Create a `.env` file with: `PORT`, `MONGO_URI`, `JWT_ACCESS_SECRET`,
   `JWT_REFRESH_SECRET`, `ACCESS_TOKEN_EXPIRY`, `REFRESH_TOKEN_EXPIRY`,
   `CLIENT_URL` and `NODE_ENV`.
2. Create a `.env.example` with the same keys but no values. Commit only this
   one.
3. Create `config/env.js` which reads all the variables in one place.
4. If any required variable is missing, the app should stop at start-up with a
   clear message saying which one is missing.

**Checkpoint:** remove `MONGO_URI` from `.env` once, start the server, and you
should see a clear error instead of a confusing crash.

---

## Step 4 — Database connection

1. Create a free cluster on MongoDB Atlas, create a database user and allow
   your IP address.
2. Write `connectDB()` in `config/db.js` with try/catch and `process.exit(1)`
   on failure.
3. Call it from `server.js` before the app starts listening.
4. Print one clear message when the connection succeeds.

**Checkpoint:** start the server and see the success message in the terminal.

---

## Step 5 — The basic middlewares

1. In `app.js`, add JSON body parsing, cookie parsing, security headers with
   `helmet` and request logging with `morgan` (only in development).
2. Add `cors` allowing only `CLIENT_URL`, with credentials allowed (needed for
   the cookie).
3. Add all of these before the routes. Order matters.

**Checkpoint:** a request from Postman still works, and the response now has
the extra security headers.

---

## Step 6 — Global error handling

1. Create `utils/AppError.js` — one custom error class that carries a message
   and an HTTP status code.
2. Create a small async wrapper in `utils` so that you do not have to write
   try/catch in every single controller from now on.
3. Create `middlewares/errorHandler.js` — placed at the very end of `app.js`.
   It always sends the same shape: `{ data, status, message }`. In development
   only, also include the stack trace.
4. Convert the common mongoose errors into friendly 400/409 messages — wrong
   ObjectId, validation error, and duplicate key error.
5. Create a "route not found" middleware for unknown URLs, returning 404.

**Checkpoint:** hit a wrong URL and get a clean 404. Force an error inside one
route and get a clean 500 with the same response shape.

---

## Step 7 — Health-check route

1. Create `GET /api/health`.
2. Return the server status, the current time and whether the database is
   connected.
3. This route will be used in Phase 4 by the uptime monitor, so keep it
   public.

**Checkpoint:** the route returns 200 and shows the database as connected.

---

## Step 8 — The Business model

1. Create `models/Business.js`.
2. Fields: `name`, `type` (enum: clinic, salon, tutor, other), `slug` (unique,
   used in public booking links later), `email` (unique), `phone`, `address`,
   `timezone` (for example `Asia/Kolkata` or `America/Toronto`), `currency`,
   `plan`, `planStatus`, `isActive` and `{ timestamps: true }`.
3. Also add a `settings` object. It will stay mostly empty now and will fill up
   in Phase 2 and Phase 3.

**Checkpoint:** the model file loads without errors when the server starts.

---

## Step 9 — The User model

1. Create `models/User.js`.
2. Fields: `business` (ObjectId ref to Business — empty only for superadmin),
   `name`, `email` (unique), `phone`, `password`, `role` (enum: owner, staff,
   superadmin), `isActive`, `lastLoginAt`, `passwordChangedAt` and timestamps.
3. The password must never come back in any response. Use `select: false` on
   the password field and select it only where you need it.
4. Superadmin belongs to the whole platform, not to any business.

**Checkpoint:** fetch a user from the database and the password is not in the
result.

---

## Step 10 — Hashing passwords

1. Add a pre-save hook on the User model which hashes the password, but only
   when the password has actually changed.
2. Inside the same hook, update `passwordChangedAt` whenever the password
   changes (not on the first save).
3. Add a schema method which compares a plain password with the saved hash.

**Checkpoint:** create a user and check in Atlas that the password is not
stored in plain text.

---

## Step 11 — Business signup

1. Create `POST /api/auth/register-business`.
2. One request takes business details and owner details together.
3. Validate everything first (validation comes properly in Step 21; for now a
   simple check is fine).
4. Make the slug from the business name with `slugify`. If it is already taken,
   add a number at the end.
5. Create the business and the owner together using a mongoose transaction, so
   that a business is never left without an owner if the second save fails.
6. Return the business, the owner (without password) and the tokens
   (tokens are made in Step 12).

**Checkpoint:** register one business in Postman. Register again with the same
email and get a 409.

---

## Step 12 — Login

1. Create `utils/tokens.js` with two helpers — one for the access token and one
   for the refresh token. Put the user ID, business ID and role inside the
   access token.
2. Create `POST /api/auth/login`.
3. Find the user by email, check that the user and their business are both
   active, and compare the password.
4. Use the same 401 message for a wrong email and a wrong password.
5. Return the access token in the JSON and set the refresh token in an
   HTTP-only cookie.
6. Update `lastLoginAt`.

**Checkpoint:** login works, the cookie is visible in Postman's cookie tab, and
a wrong password gives 401 with a generic message.

---

## Step 13 — Refresh token and logout

1. Create `models/RefreshToken.js` with `user`, the hashed token and an expiry.
   Save one record on every login.
2. Create `POST /api/auth/refresh` — read the cookie, verify the token, check it
   exists in the database, and send a new access token.
3. Create `POST /api/auth/logout` — delete the saved refresh token and clear the
   cookie.

**Checkpoint:** after logout, calling refresh with the old cookie gives 401.

---

## Step 14 — My profile and change password

1. Create `GET /api/auth/me` — returns the logged-in user and their business.
2. Create `PUT /api/auth/change-password` — ask for the old password, check
   it, save the new one.
3. After changing the password, delete all the user's refresh tokens so that
   other devices get logged out.

**Checkpoint:** after changing the password, the old access token stops working
(this is checked by the protect middleware in Step 16).

---

## Step 15 — Forgot and reset password

1. Create `POST /api/auth/forgot-password`. Make a random token with `crypto`,
   save its hashed version on the user with a 15-minute expiry.
2. For now, print the reset link in the console. Real email comes in Phase 3.
3. Always return the same message whether the email exists or not.
4. Create `POST /api/auth/reset-password/:token`. Hash the incoming token, find
   the user with that hash and a future expiry, save the new password and clear
   the reset fields.

**Checkpoint:** the full flow works once, and the same link does not work a
second time.

---

## Step 16 — The protect middleware

1. Create `middlewares/protect.js`.
2. Read the `Bearer` token from the `Authorization` header and verify it.
3. Load the user and reject the request with 401 if: the user is deleted, the
   user is inactive, the password was changed after the token was issued.
4. Reject with 403 if the user's business is suspended.
5. Put the user and the business ID on `req` for the next handlers.

**Checkpoint:** `/me` without a token gives 401, with a token gives 200.

---

## Step 17 — The role middleware

1. Create `middlewares/restrictTo.js` — it takes a list of allowed roles and
   sends 403 to everyone else.
2. Plan the rules: only `owner` can add staff and change settings, `owner` and
   `staff` can view bookings, only `superadmin` can see all businesses.

**Checkpoint:** a staff user calling an owner-only route gets 403.

---

## Step 18 — Keeping each business's data separate

1. Every query for services, staff, bookings and customers must include the
   business ID taken from `req`, never from the body.
2. Write a short checklist in your notes and follow it in every controller
   from now on.
3. Even when finding by ID, find by ID **and** business ID together.

**Checkpoint:** create two businesses. With business A's token, try to read
business B's staff user by its ID. You must get 404, not the data.

---

## Step 19 — Staff accounts

1. Create `POST /api/staff-users` (owner only). It creates a staff login inside
   the same business with a temporary password.
2. Owner can list staff users, deactivate and reactivate them.
3. A deactivated user cannot log in and their old token stops working.

**Checkpoint:** create a staff user, log in as staff, deactivate, and confirm
the next request fails.

---

## Step 20 — Public API key for each business

1. Create a random key with a recognisable prefix like `bk_live_`.
2. Save only its hashed version on the business, plus the last 4 characters
   and a `lastUsedAt` date.
3. Show the full key to the owner only once — right after it is generated.
4. Routes (owner only): view the key info (last 4 characters only), and
   regenerate the key. On regeneration, the old key must stop working at once.
5. This key will be used by the booking widget in Phase 4.

**Checkpoint:** regenerate twice. The second response shows a different key,
and the database never has the full key stored.

---

## Step 21 — Input validation

1. Create `middlewares/validate.js` — it takes a `zod` schema and checks body,
   params and query.
2. If validation fails, return 400 with all the field errors together in one
   clean response.
3. Write schemas for every route built so far: valid email, phone, password
   strength, allowed timezones, allowed business types.

**Checkpoint:** send an empty body to register and see all the errors listed in
one response, not one by one.

---

## Step 22 — Testing matrix

Prepare a Postman collection with environment variables for the base URL and
the token, and a small script that saves the token automatically after login.
Then confirm all of these:

1. Register business → 201. Same email again → 409.
2. Login with correct details → 200. Wrong password → 401 with a generic
   message.
3. Refresh → new access token. After logout, refresh → 401.
4. `/me` without token → 401. With a wrong token → 401.
5. Change password → old token stops working.
6. Forgot and reset password work once, and the link fails the second time.
7. Staff calling an owner-only route → 403.
8. Deactivated user → cannot log in, old token → 401.
9. Suspended business → 403.
10. API key regenerate → old key stops working.
11. Business A reading business B's data → 404.
12. Password visible in any response → must be nowhere.

---

## Common mistakes to avoid

- Taking `business` or `role` from the request body.
- Hashing the password again while updating some other field, and then login
  stops working.
- Telling the client whether the email or the password was wrong.
- Storing refresh tokens or API keys in plain text.
- Forgetting `credentials: true` in CORS, and then the cookie never reaches.
- Putting `listen` inside `app.js`.
- Finding a document only by ID, without the business ID.
- Mixing up 401 and 403.
- An empty `catch` block anywhere.

---

## Hints (kindly see only after attempting)

- In the pre-save hook, `this.isModified("password")` tells you whether the
  password changed.
- `jwt.verify` gives you `iat` (issued at, in seconds). Compare it with
  `passwordChangedAt` to know if the token is older than the password.
- For the transaction, start a session with `mongoose.startSession()`, and pass
  `{ session }` to both creates.
- `crypto.randomBytes(32).toString("hex")` gives a good random token, and
  `crypto.createHash("sha256")` gives its hash.
- zod's `safeParse` returns the errors instead of throwing, which is easier to
  format.

---

## Completion checklist

- [ ] The six conceptual questions answered in writing
- [ ] Phase 1 packages installed, `.env` and `.env.example` ready
- [ ] `app.js` and `server.js` separate
- [ ] Global error handler and 404 handler working
- [ ] Health-check route working
- [ ] Business and User models done, password never returned
- [ ] Password hashing in a pre-save hook
- [ ] Business signup inside a transaction
- [ ] Login with access token and refresh token cookie
- [ ] Refresh and logout working
- [ ] `/me`, change password, forgot and reset password done
- [ ] `protect` and `restrictTo` middlewares working
- [ ] Staff accounts with deactivate and reactivate
- [ ] API key generate and regenerate, only hash saved
- [ ] zod validation on every route
- [ ] Two-business data separation test passed
- [ ] Complete testing matrix passed
- [ ] Code pushed
