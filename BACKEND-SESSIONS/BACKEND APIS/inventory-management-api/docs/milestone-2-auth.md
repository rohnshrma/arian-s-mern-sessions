# Milestone 2 — Authentication

**Goal:** by the end of this milestone, the inventory should not be open to the
whole world. A person will have to register, then login, and only with a valid
token they will be able to touch the products. Also, deleting a product should
be allowed to the admin only.

**Estimated effort:** 2 sessions.

**Pre-requisites:** Milestone 1 fully done and tested. Kindly also revise the
`userControllers.js` and `middlewares/auth.js` files of the TDL project, because
this milestone is the same thing done once more, on your own.

> Only two new packages here — `bcryptjs` and `jsonwebtoken`. Both we have
> already used. Nothing else is to be installed. No express-session, no passport
> in this project.

---

## Step 0 — Understand before coding

Write down the answers to these in your own words, in a file or a notebook.
Five minutes of thinking here will save you three hours of debugging later.

1. What is the difference between authentication and authorisation?
2. Why do we never store the password as it is in the database?
3. What are the three parts of a JWT, and which part makes it tamper-proof?
4. If anybody can read the payload of a JWT, then what should we never put
   inside it?
5. Who signs the token, and who verifies it?
6. What is the difference between 401 and 403?

---

## Step 1 — New dependencies and variables

1. Install `bcryptjs` and `jsonwebtoken`.
2. Add one new key in your `.env` — `JWT_SECRET`. Also update `.env.example`.
3. The secret should be a long random string. Kindly do not keep it as
   `secret123`, and do not hardcode it in any file.
4. We will keep the expiry as `"7d"`, same as TDL, passed directly in the
   `jwt.sign` options.

---

## Step 2 — The User model

Create `models/user.js` with these fields. Keep it as simple as the TDL user
model, only one extra field.

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | required, trim |
| `email` | String | required, unique, lowercase, minlength 3 |
| `password` | String | required, minlength 8 |
| `role` | String | enum — admin, staff; default staff |
| `isActive` | Boolean | default true |

Points to take care of:

1. Add `{ timestamps: true }`, same as all our other models.
2. The hashing will **not** be done in the model. We are doing it in the
   controller with `bcrypt.hash`, exactly like TDL. Pre-save hooks and schema
   methods we have not covered, so kindly do not use them here.
3. The `minlength: 8` on the password checks the plain password only when you
   pass the plain value. Since we hash before saving, the hash will always be
   long. So do your own length check in the controller as well, before hashing.
   Think about why this is needed and note it down.

**Checkpoint:** register one user later and then look at the document in Atlas —
the password should be an unreadable hash, not plain text.

---

## Step 3 — Registration endpoint

Create `controllers/userControllers.js` and `routes/userRoutes.js`, and mount the
router under `/api/auth` in `server.js`.

| Method | Endpoint | Success code |
|--------|----------|--------------|
| POST | `/api/auth/register` | 201 |

Steps and rules:

1. Accept name, email and password from `req.body`.
2. Very important — do **not** take `role` from the request body. Otherwise
   anybody can register themselves as admin. The first admin you will create by
   registering normally and then changing that one field directly in Atlas. Note
   this down as your approach.
3. Check that all three fields are present, and that the password is at least 8
   characters, before hashing anything.
4. Check with `findOne` whether the email already exists, and send 409 if it
   does — same as the existing-user check in TDL.
5. Hash the password with `bcrypt.hash(password, 10)` and then `create` the user.
6. In the response, send the token and a small user object with name, email and
   role. **Never** send the password field back, not even the hashed one. Build
   the response object by hand with only the fields you want.

**Checkpoint:** register the same email twice and confirm the second attempt
gives a proper 409 and not a 500.

---

## Step 4 — The token helper

1. Write one small helper function in the controller file which takes the user
   and returns a signed token, keeping only `{ id: user._id, role: user.role }`
   in the payload. Nothing else goes in.
2. Kindly **return** the value from this function. If the `return` is missing,
   the function will give back `undefined` and your response will go out with
   no token, without showing any error. So check the register and login
   responses carefully for this.

---

## Step 5 — Login endpoint

| Method | Endpoint | Success code |
|--------|----------|--------------|
| POST | `/api/auth/login` | 200 |

Steps and rules:

1. Accept email and password.
2. Find the user with `findOne`, then compare using
   `bcrypt.compare(password, user.password)`.
3. For both the cases — email not found and password not matching — send the
   **same** generic message, something like "invalid email or password", with
   401. Do not tell the attacker which one of the two was wrong.
4. Block the login with 403 if `isActive` is false.
5. On success send 200 with the token and the small user object. Do note that
   login is not creating anything new, so 200 is the correct code here, not
   201.

**Checkpoint:** three Postman tests — correct credentials, wrong password,
unknown email. The last two must give identical messages and a 401.

---

## Step 6 — The protect middleware

Create `middlewares/auth.js` and export a named function `protect`. This is the
same middleware as TDL, so write it from memory first and then compare.

1. Read the `authorization` header and take the token out of the
   `Bearer <token>` format.
2. If the header is missing or does not start with `Bearer `, send 401.
3. Verify with `jwt.verify` and take the `id` out of the payload.
4. Fetch the user with `findById`. Do not trust the payload blindly — the user
   may have been deleted or deactivated after the token was issued.
5. If the user is not found, or `isActive` is false, send 401.
6. Attach the user on `req.user` and call `next()`.
7. The `catch` block must send 401 with a message like "invalid or expired
   token". Kindly do not leave this block empty, otherwise the request will just
   keep hanging with no reply.

Now protect the product routes by passing `protect` while mounting the router in
`server.js`, exactly the way TDL does it for the task routes.

**Checkpoint:** hit any product endpoint with no token, then with a random
string as the token, then with a valid token. All three behaviours should be
correct.

---

## Step 7 — Admin only middleware

We are not writing any fancy role system. Just one more plain middleware in the
same file, written in the same style as `protect`.

1. Export one more named function, `adminOnly`, which runs **after** `protect`.
2. It should check `req.user.role` and call `next()` if the role is admin.
3. Otherwise send 403 with a clear message. Kindly understand the difference —
   401 means "I do not know who you are", 403 means "I know who you are, but
   you are not allowed".
4. Apply the two middlewares as per this table. For a single route you can pass
   the middleware as the second argument inside the `route()` chain.

| Action | staff | admin |
|--------|-------|-------|
| View the product list and a single product | Yes | Yes |
| Stock in and stock out | Yes | Yes |
| Create a product | Yes | Yes |
| Update a product | Yes | Yes |
| Delete a product | No | Yes |
| View the users list | No | Yes |

**Checkpoint:** create one staff user and one admin user, and verify every row
of the above table in Postman.

---

## Step 8 — A few user endpoints

| Method | Endpoint | Purpose | Who can access |
|--------|----------|---------|----------------|
| GET | `/api/auth/me` | Details of the logged-in user | Any logged-in user |
| PUT | `/api/auth/me` | Update own name | Any logged-in user |
| PUT | `/api/auth/change-password` | Change own password | Any logged-in user |
| GET | `/api/users` | List all the users | Admin only |

Rules:

1. For `/me`, the user is already sitting on `req.user` from the middleware. So
   no database call is needed just to read it. But do remove the password field
   from whatever you send back.
2. For change password, ask for the current password also, compare it with
   `bcrypt.compare`, and only then hash and save the new one. Also apply the
   8 character check on the new password.
3. A user must never be able to change their own role through any endpoint.
4. In the users list, map over the results and send only name, email, role and
   `isActive`. The password must not appear in any response of any endpoint —
   kindly check each one.

---

## Step 9 — Testing matrix

Prepare the Postman collection and confirm all of these:

1. Every product endpoint without a token → 401.
2. Every product endpoint with a wrong token → 401, and the request does not
   hang.
3. Staff trying to delete a product → 403.
4. Admin deleting a product → 200.
5. Deactivated user trying to login → 403.
6. Deactivated user using an old valid token → 401.
7. Password visible in any response → must be nowhere.
8. Token coming as `undefined` in the register or login response → must not
   happen.

---

## Common mistakes to avoid

- Forgetting the `return` inside the token helper, so the token is `undefined`.
- Hashing the password again while updating some other field, and then login
  stops working.
- Accepting `role` from the registration body.
- Telling the client whether the email or the password was wrong.
- Returning the token but forgetting to actually protect the routes.
- Keeping the JWT secret inside the code instead of `.env`.
- Mixing up 401 and 403.
- An empty `catch` block in the middleware.
- Sending the whole user document, hashed password included, in the response.

---

## Hints (kindly see only after attempting)

- The header may not be present at all, so keep a fallback empty string before
  calling `startsWith` on it.
- `jwt.verify` throws when the token is wrong or expired. That is why it sits
  inside the `try` block.
- A middleware is just a function taking `(req, res, next)`. `adminOnly` is
  nothing more than that — one `if` and one `next()`.
- `bcrypt.compare` returns a promise, so it needs `await`.

---

## Completion checklist

- [ ] The six conceptual questions answered in writing
- [ ] `bcryptjs` and `jsonwebtoken` installed, `JWT_SECRET` in `.env`
- [ ] User model with role and `isActive`, hashing done in the controller
- [ ] Register endpoint with the duplicate email check and no `role` from body
- [ ] Token helper actually returning the token
- [ ] Login endpoint with a generic 401 message and the correct 200 code
- [ ] `protect` middleware working, with a non-empty `catch` block
- [ ] `adminOnly` middleware sending 403
- [ ] The full role table verified in Postman
- [ ] `/me`, change password and users list endpoints done
- [ ] Password absent from every single response
- [ ] Complete testing matrix passed
- [ ] Code pushed
