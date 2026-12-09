# Milestone 3 — Relations

**Goal:** till now our Product was standing alone. Now we will connect it with
Category, Supplier, User and a stock movement history, so that the API starts
behaving like an actual inventory system.

**Estimated effort:** 3 sessions.

**Pre-requisites:** Milestones 1 and 2 both complete and tested. Kindly also
look once at `models/task.js` of TDL, where `user` is already an ObjectId
reference — that one line is the base of this entire milestone.

> **No new package in this milestone.** Everything here is done with mongoose,
> which is already installed.
>
> There is exactly one new mongoose method we will learn — `populate()`. When we
> store a reference, only the id gets saved. `populate()` tells mongoose to go
> and fetch that related document in the same query, so that the response shows
> the category name instead of just a long id string.
>
> Aggregation pipelines, transactions and custom indexes are **not** part of this
> project. The reports in Step 6 are done with the same `find` and plain
> JavaScript which we already know.

---

## Step 0 — Understand the relationships first

Before writing a single line, draw the relationships on paper. Then write down
your answers:

1. One category has many products, and one product belongs to one category.
   What type of relation is this?
2. One product can be supplied by many suppliers, and one supplier supplies many
   products. What type of relation is this, and how will we store it?
3. Every stock movement is done by some user and belongs to some product. Where
   should this information be stored?
4. In TDL, why did we store the user's id inside the task, and not the whole
   list of tasks inside the user?
5. If a category is deleted, what should happen to the products of that
   category? Decide your policy and write it down — you will have to implement
   exactly this later.

Keep this note in the repository. It is part of the deliverable.

---

## Step 1 — Category module

Create `models/category.js`:

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | required, unique, trim |
| `description` | String | not required |
| `isActive` | Boolean | default true |

Plus `{ timestamps: true }`, as always.

Endpoints, under `/api/categories`, all of them behind `protect`:

| Method | Endpoint | Who can access |
|--------|----------|----------------|
| POST | `/api/categories` | Any logged-in user |
| GET | `/api/categories` | Any logged-in user |
| GET | `/api/categories/:id` | Any logged-in user |
| PUT | `/api/categories/:id` | Any logged-in user |
| DELETE | `/api/categories/:id` | Admin only |

Rules:

1. Duplicate category name → 409, checked with a `findOne` first.
2. Deletion must follow the policy you decided in Step 0. If your policy is
   "block the deletion when products exist", then count the products of that
   category first and send 409 along with the count.

---

## Step 2 — Supplier module

Create `models/supplier.js`. Keep all the fields flat, same style as our other
models — no nested objects.

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | required, trim |
| `phone` | String | required |
| `email` | String | not required, lowercase |
| `city` | String | required, trim |
| `state` | String | required, trim |
| `pincode` | String | required |
| `isActive` | Boolean | default true |

Endpoints: the same five as Category, under `/api/suppliers`, with the same
permissions.

Rules:

1. Keep `phone` and `pincode` as String, not Number. Think once why — what
   happens to a pincode which starts with a zero? Note down your answer.
2. Check in the controller that the phone has exactly 10 digits and the pincode
   has exactly 6 digits, and send 400 if not. Ten characters is not the same
   thing as ten digits.
3. If a supplier is deactivated, their products should still remain in the
   system.

---

## Step 3 — Connect Product with Category, Supplier and User

1. Add a `category` field in the Product schema — type
   `mongoose.Schema.Types.ObjectId` with `ref` pointing to your category model,
   and `required: true`. Exactly the way `user` is written in `models/task.js`.
2. Add a `suppliers` field which is an **array** of such references. Keep it not
   required.
3. Add a `createdBy` field referencing the user model, and set it from
   `req.user._id` — never from the request body. Same as how `ADD_TASK` sets the
   user in TDL.
4. While creating or updating a product, check with a `findById` that the given
   category actually exists. A reference to a non-existent document is accepted
   happily by MongoDB, so this check is your responsibility. Do the same for
   every supplier id in the array.
5. If the category or any supplier is not found, send 400 and mention which id
   was not found.
6. Your old products in the database do not have a category. Decide what you
   will do with them — delete the test data and start fresh is perfectly fine
   for a practice project. Write down your decision.

**Checkpoint:** try creating a product with a valid-looking but non-existent
category id, and confirm you are getting a 400.

---

## Step 4 — Populate the references

1. In the product list and the single product endpoints, chain `.populate()` on
   your `find` query.
2. Populate the category with only its `name`, the suppliers with only `name`
   and `phone`, and `createdBy` with only `name` and `email`. `populate` accepts
   a second argument for choosing the fields — kindly use it. Sending the whole
   related document every time will make your response unnecessarily heavy.
3. Allow filtering the product list by `category` id through a query parameter,
   and by `supplier` id as well. Note that for the array field, a plain equality
   filter on the id already works in MongoDB — try it and see.
4. Add two nested endpoints:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/categories/:id/products` | All the products of this category |
| GET | `/api/suppliers/:id/products` | All the products of this supplier |

5. The search and sort from Milestone 1 must continue working. Do not write that
   logic again — reuse your existing function wherever possible.

**Checkpoint:** one request which filters by category, searches by name and
sorts by price, with the category and supplier names visible in the response
instead of ids.

---

## Step 5 — Stock movement history

This is the heart of this milestone. Till now the quantity was changing but
there was no record of who changed it and why. Now every change has to be
logged.

Create `models/stockMovement.js`:

| Field | Type | Rules |
|-------|------|-------|
| `product` | ObjectId, ref to product | required |
| `type` | String | enum — IN, OUT; required |
| `quantity` | Number | required, minimum 1 |
| `previousQuantity` | Number | required |
| `newQuantity` | Number | required |
| `supplier` | ObjectId, ref to supplier | not required |
| `reason` | String | not required |
| `performedBy` | ObjectId, ref to user | required, from `req.user._id` |

Plus `{ timestamps: true }`, which gives you the date of the movement for free.

Rules:

1. Modify the stock-in and stock-out endpoints from Milestone 1 so that each one
   also creates a stock movement entry with `create`.
2. First save the product, then create the movement entry. Now think about this
   and write your answer — if the second step fails, what will be the state of
   your data? Doing both together needs transactions, which we have not covered,
   so for now just note down the problem. Awareness is enough at this stage.
3. For a stock-in, the supplier id should be compulsory in your controller
   check, and it must exist. For a stock-out, the reason should be compulsory.
4. Movement records are **never** to be edited or deleted. So no PUT and no
   DELETE route for them. A wrong entry is corrected by passing a new opposite
   entry, exactly like in real accounting.

Endpoints:

| Method | Endpoint | Purpose | Who can access |
|--------|----------|---------|----------------|
| GET | `/api/movements` | All the movements, with filters | Admin only |
| GET | `/api/products/:id/movements` | Movement history of one product | Any logged-in user |

Filters on the movements list — by type, by product and by supplier. Populate
the product name, the supplier name and the user's name in the response. Default
sorting should be newest first.

**Checkpoint:** do four stock operations on one product and then confirm that
the history shows all four entries in the correct order, with the previous and
new quantities matching perfectly at every step.

---

## Step 6 — Simple reports

Now the endpoints which actually give value to the shop owner. Keep all of these
inside plain `find` queries plus normal JavaScript — `reduce`, `filter`, `map`
and the `length` property. No aggregation pipeline is to be used here.

| Method | Endpoint | What it should return | Access |
|--------|----------|----------------------|--------|
| GET | `/api/reports/stock-value` | Total stock value of the whole inventory — quantity into price, added up | Admin only |
| GET | `/api/reports/low-stock` | Products at or below quantity 5, with the category name populated | Any logged-in user |
| GET | `/api/reports/category-wise` | For each category, the number of products in it | Admin only |
| GET | `/api/reports/dashboard` | Total counts of products, categories, suppliers and users | Admin only |

Rules:

1. For the stock value, fetch the products and then calculate the total with
   `reduce`. We are doing the calculation in JavaScript because the database way
   of doing it comes in the aggregation session later.
2. For the category-wise count, fetch the categories, then for each one count
   its products. Revise how to run such queries one after another inside a loop
   properly with `await`.
3. Verify at least two of these reports by calculating the expected figure
   manually from your test data. If the numbers do not match exactly, your logic
   has a bug.

---

## Step 7 — Final clean up

1. Make sure every single endpoint of all three milestones is still working.
   Adding relations very often breaks the older endpoints, so kindly retest
   everything, not just the new ones.
2. Update the `README.md` with the final list of all your endpoints.
3. Export the complete Postman collection, organised milestone wise.
4. Write a short `NOTES.md` containing the answers to all the thinking questions
   which were asked across the three documents.
5. Commit and push.

---

## Common mistakes to avoid

- Storing a reference without checking whether that document actually exists.
- Writing the `ref` string different from the name given in `mongoose.model`.
  Both must match exactly, otherwise `populate` will return `null`.
- Forgetting to `await` the populate query.
- Populating everything, including fields nobody asked for.
- Saving the stock movement but forgetting to update the product quantity, or
  the other way round.
- Allowing movement records to be edited or deleted.
- Taking `performedBy` from the request body instead of `req.user._id`.
- Forgetting that `protect` and `adminOnly` from Milestone 2 apply to all these
  new routes also.
- Using `forEach` with `await` inside it and then wondering why the response
  went empty.

---

## Hints (kindly see only after attempting)

- For the reference field, copy the exact three-line pattern from
  `models/task.js` of TDL and change the `ref` value.
- For choosing fields in populate, the second argument can simply be a string of
  the field names separated by spaces.
- For counting the products of a category, `find(...).length` works, but there
  is a shorter mongoose way also — search for how to count documents.
- For running queries inside a loop with `await`, revise the plain `for` loop
  and `for...of`, and why `forEach` does not wait.

---

## Completion checklist

- [ ] Relationship notes written and committed
- [ ] Category module done, with the delete policy implemented
- [ ] Supplier module done, with flat fields and the digit checks
- [ ] Product connected to category, suppliers and `createdBy`
- [ ] Existence of every referenced id verified before saving
- [ ] `populate` used with selected fields only, and names showing instead of ids
- [ ] Both nested product listing endpoints working
- [ ] Stock movement model created and entries getting logged
- [ ] Movements have no update or delete route
- [ ] All four report endpoints working and manually verified
- [ ] All the endpoints of the earlier milestones retested
- [ ] README updated, Postman collection and `NOTES.md` committed
- [ ] Code pushed
