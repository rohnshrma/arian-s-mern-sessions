# Milestone 2 — Authentication and Authorisation

**Goal:** by the end of this milestone, the inventory should not be open to the
whole world. A person will have to register, then login, and only with a valid
token they will be able to touch the products. Also, a normal staff member and
an admin should not be having the same powers.

**Estimated effort:** 2 to 3 sessions.

**Pre-requisites:** Milestone 1 fully done and tested. Also kindly revise what
hashing is, and how it is different from encryption.

> Again, the same rule — steps only, no solutions.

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
6. What happens when a token expires, and how should the client handle that?

---

## Step 1 — New dependencies

1. Install the package used for hashing passwords.
2. Install the package used for creating and verifying JSON Web Tokens.
3. Add two new keys in your `.env` — one for the token secret and one for the
   token expiry duration. Also update `.env.example` accordingly.
4. The secret should be a long random string. Kindly do not keep it as
   `secret123`, and do not hardcode it in any file.

---

## Step 2 — The User model

Create the User schema with these fields:

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | required, trimmed |
| `email` | String | required, unique, lowercase, valid email format |
| `password` | String | required, minimum 8 characters, must not be returned in queries by default |
| `role` | String | one of — admin, manager, staff; default staff |
| `isActive` | Boolean | default true |

Points to take care of:

1. The password field should be excluded from query results by default, so that
   it never goes out accidentally in any response.
2. Hash the password just before saving, and only when the password field has
   actually been modified. Otherwise every profile update will re-hash an
   already hashed password, and login will stop working. This is a very common
   mistake, kindly handle it.
3. Keep the hashing cost factor reasonable — too low is insecure, too high will
   make your login slow.
4. Add one method on the model which compares a plain password with the stored
   hash, so that the controller stays clean.
5. Add one more method or helper which generates the signed token for a user.
   Keep only the user id and the role in the payload. Nothing else.

**Checkpoint:** create one user directly, then look at the document in Compass —
the password should be an unreadable hash, not plain text.

---

## Step 3 — Registration endpoint

| Method | Endpoint | Success code |
|--------|----------|--------------|
| POST | `/api/auth/register` | 201 |

Steps and rules:

1. Accept name, email and password. Ignore anything else sent in the body.
2. Very important — do **not** accept `role` from the request body during
   registration. Otherwise anybody can register themselves as admin. Think about
   how the first admin will then be created, and note down your approach.
3. Validate that all required fields are present before hitting the database.
4. Check whether the email already exists, and respond with 409 if it does.
5. On success, return the user details without the password. Decide whether you
   want to return a token immediately on registration or force a login, and keep
   it consistent.

**Checkpoint:** register the same email twice and confirm the second attempt
gives a proper 409 and not a 500.

---

## Step 4 — Login endpoint

| Method | Endpoint | Success code |
|--------|----------|--------------|
| POST | `/api/auth/login` | 200 |

Steps and rules:

1. Accept email and password.
2. Fetch the user along with the password field, since by default it is hidden.
3. Compare the given password with the stored hash using your model method.
4. For both the cases — email not found and password not matching — send the
   **same** generic message, something like "Invalid email or password". Do not
   tell the attacker which one of the two was wrong.
5. Block login if `isActive` is false, with 403.
6. On success, send back the token along with the basic user details.

**Checkpoint:** three Postman tests — correct credentials, wrong password,
unknown email. The last two must give identical messages and a 401.

---

## Step 5 — The protect middleware

1. In the `middlewares` folder, write one middleware which runs before the
   protected controllers.
2. It should read the token from the `Authorization` header in the
   `Bearer <token>` format.
3. If the header is missing or the format is wrong, respond with 401.
4. Verify the token. If verification fails or the token has expired, respond
   with 401 and a message which makes the reason clear to the frontend.
5. After verification, fetch the user from the database using the id in the
   payload, and attach that user to the request object. Do not trust the payload
   blindly — the user may have been deleted or deactivated after the token was
   issued.
6. If the user no longer exists or is inactive, respond with 401.

**Checkpoint:** hit a protected route with no token, with a random string as the
token, and with a valid token. All three behaviours should be correct.

---

## Step 6 — Role based authorisation

1. Write one more middleware which takes the allowed roles as arguments and
   checks whether the logged-in user's role is in that list.
2. If the role is not allowed, respond with 403 — not 401. Kindly understand the
   difference: 401 means "I do not know who you are", 403 means "I know who you
   are, but you are not allowed".
3. Apply the two middlewares to the product routes as per this matrix:

| Action | staff | manager | admin |
|--------|-------|---------|-------|
| View product list and single product | Yes | Yes | Yes |
| Stock in and stock out | Yes | Yes | Yes |
| Create product | No | Yes | Yes |
| Update product | No | Yes | Yes |
| Delete product | No | No | Yes |
| View and manage users | No | No | Yes |

4. Decide whether you want the whole product router protected in one line, or
   each route separately. Both are acceptable, but be clear why you chose it.

**Checkpoint:** create three users with three different roles and verify every
single row of the above table in Postman.

---

## Step 7 — Profile and account endpoints

| Method | Endpoint | Purpose | Who can access |
|--------|----------|---------|----------------|
| GET | `/api/auth/me` | Details of the logged-in user | Any logged-in user |
| PUT | `/api/auth/me` | Update own name or email | Any logged-in user |
| PATCH | `/api/auth/change-password` | Change own password | Any logged-in user |
| GET | `/api/users` | List all users | Admin only |
| PATCH | `/api/users/:id/role` | Change a user's role | Admin only |
| PATCH | `/api/users/:id/status` | Activate or deactivate a user | Admin only |

Rules:

1. For change password, always ask for the current password also, and verify it
   before setting the new one.
2. A user must never be able to change their own role through any endpoint.
3. An admin should not be able to deactivate their own account. Handle this
   case, otherwise you can lock yourself out of your own system.
4. The password field must not appear in any response of any of these
   endpoints. Check each one.

---

## Step 8 — Hardening

1. Add a rate limit on the login and register routes, so that somebody cannot
   try a thousand passwords in a minute.
2. Add the security headers middleware.
3. Enable CORS, and keep the allowed origin configurable through `.env`.
4. Decide what the token expiry should be, and note down the trade-off — a long
   expiry is convenient but risky, a short expiry is safer but needs a refresh
   mechanism.
5. Optional, only if time permits — implement refresh tokens. Attempt this only
   after everything else is working.

---

## Step 9 — Testing matrix

Prepare one Postman collection with folders for each role and confirm all of
these:

1. Every product endpoint without a token → 401.
2. Every product endpoint with an expired token → 401.
3. Staff trying to create a product → 403.
4. Manager trying to delete a product → 403.
5. Admin doing everything → success.
6. Deactivated user trying to login → 403.
7. Deactivated user using an old valid token → 401.
8. Password visible in any response → must be nowhere.

---

## Common mistakes to avoid

- Re-hashing the password on every save and then login stops working.
- Forgetting to explicitly select the password field during login.
- Accepting `role` from the registration body.
- Telling the client whether the email or the password was wrong.
- Returning the token but forgetting to actually protect the routes.
- Keeping the token secret inside the code instead of `.env`.
- Mixing up 401 and 403.
- Putting the error middleware before the routes, and then it never runs.

---

## Hints (kindly see only after attempting)

- Look at the pre-save hook in Mongoose, and the `isModified` check inside it.
- For hiding a field by default, look at `select: false` in the schema.
- For the first admin, think about a one-time seed script or a direct database
  update.
- For middleware chaining, remember that a middleware can take arguments if it
  returns another function.

---

## Completion checklist

- [ ] The six conceptual questions answered in writing
- [ ] User model with hashing in the pre-save hook
- [ ] Password hidden by default and absent from every response
- [ ] Register endpoint with duplicate email handled
- [ ] Login endpoint with a generic failure message
- [ ] Protect middleware verifying the token and re-fetching the user
- [ ] Role middleware with 403 responses
- [ ] Full role matrix verified in Postman
- [ ] Profile, change password and admin user endpoints done
- [ ] Rate limiting, security headers and CORS added
- [ ] Complete testing matrix passed
- [ ] Code pushed
