# Milestone 3 — Relations

**Goal:** till now our Product was standing alone. Now we will connect it with
Category, Supplier, User and a Stock Movement history, so that the API starts
behaving like an actual inventory system and not just one table with five
endpoints.

**Estimated effort:** 3 to 4 sessions.

**Pre-requisites:** Milestones 1 and 2 both complete and tested.

> Same rule as before — only the steps are given here. Write the code yourself.

---

## Step 0 — Understand the relationships first

Before writing a single line, draw the relationships on paper or on a
whiteboard. Then write down your answers:

1. One category has many products, and one product belongs to one category.
   What type of relation is this?
2. One product can be supplied by many suppliers, and one supplier supplies many
   products. What type of relation is this, and how do we store it in MongoDB?
3. Every stock movement is done by some user and belongs to some product. Where
   should this information be stored?
4. When do we **reference** another document, and when do we **embed** it inside?
   Give one example of each from this very project.
5. If a category is deleted, what should happen to the products of that
   category? Decide your policy and write it down — you will have to implement
   exactly this later.

Keep this note in the repository. It is part of the deliverable.

---

## Step 1 — Category module

Create the Category model with these fields:

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | required, unique, trimmed |
| `slug` | String | unique, lowercase, generated from the name |
| `description` | String | optional |
| `isActive` | Boolean | default true |

Endpoints:

| Method | Endpoint | Who can access |
|--------|----------|----------------|
| POST | `/api/categories` | Admin, Manager |
| GET | `/api/categories` | Any logged-in user |
| GET | `/api/categories/:id` | Any logged-in user |
| PUT | `/api/categories/:id` | Admin, Manager |
| DELETE | `/api/categories/:id` | Admin |

Rules:

1. The slug should be generated automatically. Do not ask the client for it.
2. Duplicate category name → 409 with a readable message.
3. Deletion must follow the policy you decided in Step 0. If your policy is
   "block the deletion when products exist", then count the products first and
   respond with 409 along with the count.

---

## Step 2 — Supplier module

Create the Supplier model with these fields:

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | required, trimmed |
| `email` | String | optional, unique if present, valid format |
| `phone` | String | required, exactly 10 digits |
| `gstNumber` | String | optional, uppercase, fixed length as per format |
| `address` | Object | city and state required, pincode of 6 digits |
| `isActive` | Boolean | default true |

Endpoints: the same five CRUD endpoints as Category, under `/api/suppliers`,
with the same role permissions.

Rules:

1. The address should be embedded inside the supplier document, not referenced.
   Think once why, and note the reason.
2. Validate the phone number and the pincode properly. Ten characters is not the
   same thing as ten digits.
3. If a supplier is deactivated, their products should still remain in the
   system. Only new purchases from them should be blocked.

---

## Step 3 — Connect Product with Category and Supplier

1. Add a `category` field in the Product schema which references the Category
   collection, and make it required.
2. Add a `suppliers` field in the Product schema which holds an array of
   references to the Supplier collection. Keep it optional.
3. Add a `createdBy` field which references the User collection, and set it from
   the logged-in user — never from the request body.
4. While creating or updating a product, verify that the given category id
   actually exists. A reference to a non-existent document is accepted happily by
   MongoDB, so this check is your responsibility. Same for every supplier id in
   the array.
5. If the category id or any supplier id does not exist, respond with 400 and
   mention which id was not found.
6. Run through your existing products in the database and decide how you will
   handle the old documents which do not have a category. Write down the plan —
   this is what migration means.

**Checkpoint:** try creating a product with a valid-looking but non-existent
category id, and confirm you are getting a 400.

---

## Step 4 — Populate the references

1. In the product list and single product endpoints, populate the category with
   only its name and slug, the suppliers with only name and phone, and
   `createdBy` with only name and email.
2. Kindly select only the needed fields while populating. Sending the whole
   related document every time will make your response unnecessarily heavy.
3. Allow filtering the product list by `category` id and by `supplier` id
   through query parameters.
4. Add one endpoint which returns all the products of a given category, in the
   nested style:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/categories/:id/products` | All products of this category |
| GET | `/api/suppliers/:id/products` | All products of this supplier |

5. Pagination, sorting and search from Milestone 1 must continue working on
   these nested endpoints also. Do not write that logic again — reuse it.

**Checkpoint:** one request which filters by category, searches by name, sorts
by price and paginates, all together, with populated fields in the response.

---

## Step 5 — Stock Movement history

This is the heart of this milestone. Till now the stock quantity was changing
but there was no record of who changed it and why. Now every change has to be
logged.

Create the StockMovement model:

| Field | Type | Rules |
|-------|------|-------|
| `product` | Ref to Product | required |
| `type` | String | one of — IN, OUT, ADJUSTMENT, RETURN |
| `quantity` | Number | required, must be greater than zero |
| `previousQuantity` | Number | required |
| `newQuantity` | Number | required |
| `supplier` | Ref to Supplier | required only when type is IN |
| `reason` | String | required for ADJUSTMENT and OUT |
| `performedBy` | Ref to User | required, taken from the logged-in user |
| `note` | String | optional |

Rules:

1. Modify the stock-in and stock-out endpoints from Milestone 1 so that each one
   of them also creates a stock movement entry.
2. The product quantity and the movement entry must both be saved, or neither.
   Think about how you will achieve this, and what happens today if the second
   save fails after the first one succeeded.
3. Movement records must be **immutable**. No update endpoint and no delete
   endpoint for them. A wrong entry is corrected by passing a new ADJUSTMENT
   entry, exactly like in real accounting.
4. A stock-in without a valid supplier id should be rejected with 400.

Endpoints:

| Method | Endpoint | Purpose | Who can access |
|--------|----------|---------|----------------|
| GET | `/api/movements` | All movements, with filters | Admin, Manager |
| GET | `/api/products/:id/movements` | Movement history of one product | Any logged-in user |
| GET | `/api/users/:id/movements` | Movements done by one user | Admin |

Filters to be supported on the movements list — by type, by product, by
supplier, by user, and by a date range. Default sorting should be newest first.

**Checkpoint:** do four stock operations on one product and then confirm that
the history is showing all four entries in the correct order, with the previous
and new quantities matching perfectly at every step.

---

## Step 6 — Reports and aggregation

Now write the endpoints which actually give value to the shop owner. These
cannot be done with simple `find` queries — use the aggregation pipeline.

| Method | Endpoint | What it should return |
|--------|----------|----------------------|
| GET | `/api/reports/stock-value` | Total stock value of the inventory, and the same broken up category wise |
| GET | `/api/reports/low-stock` | Products at or below their low stock threshold, with their category and suppliers |
| GET | `/api/reports/top-moving` | Top 10 products by total outward quantity in a given date range |
| GET | `/api/reports/dead-stock` | Products having no outward movement at all in the last given number of days |
| GET | `/api/reports/supplier-summary` | Supplier wise count of products and total inward quantity |
| GET | `/api/reports/dashboard` | Counts of products, categories, suppliers and users, plus today's total inward and outward |

Rules:

1. All the report endpoints should be restricted to admin and manager only.
2. Accept a date range wherever it is applicable, and keep a sensible default
   like the last 30 days.
3. Stock value means quantity multiplied by price, summed up. Do this
   calculation inside the database, not in JavaScript after fetching all the
   documents.
4. Dates coming from query parameters are strings. Convert and validate them
   before using. An invalid date should give 400.

**Checkpoint:** verify at least two of these reports by calculating the expected
figure manually from your test data. If the numbers do not match exactly, your
pipeline has a bug.

---

## Step 7 — Indexes and performance

1. Add indexes on the fields you are filtering and sorting by most often —
   product name, SKU, the category reference, and the movement date.
2. Use the explain output to see whether your queries are actually using those
   indexes or doing a full collection scan.
3. Note down one observation — which query became faster, and by how much.
4. Think about whether `countDocuments` on a very large collection is a good
   idea for pagination, and write your opinion.

---

## Step 8 — Final clean up

1. Make sure every single endpoint of all three milestones is still working.
   Adding relations very often breaks the older endpoints, so kindly retest
   everything, not just the new ones.
2. Update the main `README.md` with the final list of all the endpoints.
3. Export the complete Postman collection, organised milestone wise.
4. Write a short `NOTES.md` containing the answers to all the thinking questions
   which were asked across the three documents.
5. Commit and push.

---

## Common mistakes to avoid

- Storing a reference without checking whether that document actually exists.
- Populating everything, including fields nobody asked for.
- Saving the stock movement but forgetting to update the product quantity, or
  the other way round.
- Allowing movement records to be edited or deleted.
- Deleting a category and leaving behind products pointing to nothing.
- Fetching all the documents and then doing the sum in JavaScript.
- Taking `performedBy` from the request body instead of the logged-in user.
- Forgetting that the role restrictions from Milestone 2 apply to all the new
  endpoints also.

---

## Hints (kindly see only after attempting)

- For references, look at the `ref` option and the ObjectId type in Mongoose.
- For validating an existing reference, think about `exists` or a simple count
  query before saving.
- For the "both or neither" problem, read about transactions and sessions in
  MongoDB, and also about the alternative of a compensating update.
- For reports, revise `$match`, `$group`, `$lookup`, `$unwind`, `$sort`,
  `$project` and `$facet`.
- For date ranges, revise `$gte` and `$lte` with actual Date objects.

---

## Completion checklist

- [ ] Relationship notes written and committed
- [ ] Category module with slug and delete policy
- [ ] Supplier module with embedded address and proper validation
- [ ] Product connected to category, suppliers and the creating user
- [ ] Existence of every referenced id verified before saving
- [ ] Populate used with selected fields only
- [ ] Nested listing endpoints working with search, sort and pagination
- [ ] StockMovement model created and movements being logged
- [ ] Movement records immutable, with no update or delete route
- [ ] All six report endpoints working and manually verified
- [ ] Indexes added and the explain output checked
- [ ] All the endpoints of the earlier milestones retested
- [ ] README updated, Postman collection and NOTES.md committed
- [ ] Code pushed
