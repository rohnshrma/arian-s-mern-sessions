# Phase 4 — SaaS and Launch

**Goal:** by the end of this phase, businesses should be paying a monthly fee,
limits should be enforced per plan, the public widget API should be safe to
open to the internet, and the product should be live with a few real pilot
customers.

**Estimated effort:** 5 to 6 sessions.

**Pre-requisites:** Phases 1, 2 and 3 complete and tested.

> Reminder: steps are given, solutions are not. Kindly attempt each step
> yourself and only then look at the hints section at the bottom.
>
> **New packages in this phase:** `stripe` (or `razorpay` for Indian
> businesses), `express-rate-limit`, `rate-limit-redis`,
> `express-mongo-sanitize`, `libphonenumber-js`, `swagger-ui-express`,
> `swagger-jsdoc`, `pino`, `@sentry/node`, and as dev dependencies `jest`,
> `supertest` and `mongodb-memory-server`.

---

## Step 0 — Understand before coding

Write down your answers to these:

1. What is a subscription, and how is it different from a one-time payment?
2. Why do we activate a plan only from the billing webhook, and never from the
   "payment success" page?
3. Why can the same webhook event arrive twice, and what problem does that
   cause?
4. Why is the public widget API the most attacked part of this project?
5. What is the difference between a unit test and an integration test?

---

## Step 1 — Define the plans

1. Create `models/Plan.js` (or a config file) with: `name` (free, basic, pro),
   monthly price in each currency, `maxStaff`, `maxBookingsPerMonth`,
   `maxSmsPerMonth`, `webhooksEnabled`, `customTemplatesEnabled` and
   `trialDays`.
2. Keep it editable without changing code — a seed script that fills the plans
   is fine.

**Checkpoint:** the three plans are in the database.

---

## Step 2 — Enforce plan limits

1. Create `middlewares/planLimits.js`.
2. Check the business's plan before: adding staff, creating bookings, enabling
   webhooks and saving custom templates.
3. When a limit is reached, return 403 with a clear message saying which limit
   and suggesting an upgrade.
4. For SMS, when the limit is reached, fall back to email only and log it as
   `skipped` — the booking itself must not fail.

**Checkpoint:** set `maxStaff` to 1 on the free plan and try adding a second
staff member.

---

## Step 3 — Free trial

1. On signup, start a trial (e.g. 14 days) with Pro features. Save the trial
   end date on the business.
2. A daily cron job emails a reminder 3 days and 1 day before the trial ends.
3. When the trial expires without payment, move the business to the free plan.

**Checkpoint:** set a business's trial end to yesterday, run the job, and see it
on the free plan.

---

## Step 4 — Subscription billing

1. Create a Stripe test account. Create one product per plan with a monthly
   price.
2. `POST /api/billing/checkout` (owner only) — creates a checkout session for
   the chosen plan and returns the payment link.
3. Save the Stripe customer ID and subscription ID on the business.
4. `POST /api/billing/portal` — returns a link to Stripe's customer portal, where
   the owner can change cards or cancel themselves.

**Checkpoint:** open the checkout link and pay with Stripe's test card.

---

## Step 5 — Billing webhooks

1. `POST /api/webhooks/billing` — this route needs the **raw** body, so it must
   be registered before `express.json()`.
2. Verify Stripe's signature. Reject anything that fails.
3. Handle: checkout completed (activate the plan), invoice paid (extend),
   payment failed (mark `past_due` and email the owner), subscription deleted
   (move to free), subscription updated (change the plan).
4. Save each processed event ID in a `ProcessedEvent` collection and skip any
   event that comes again.

**Checkpoint:** use the Stripe CLI or dashboard to resend one event twice — the
plan changes only once.

---

## Step 6 — The public widget API

1. Create routes under `/api/public/:slug/` that work with the API key (sent in
   an `x-api-key` header) instead of a login.
2. Create `middlewares/apiKeyAuth.js` — hash the incoming key, find the
   business, check the slug matches, update `lastUsedAt`.
3. Routes: business info, active services, staff for a service, available
   dates, available slots, and create booking (with `source: "widget"`).
4. Return only what the widget needs. Never internal notes, never other
   customers' data.
5. `GET /api/public/:slug/bookings/:reference?phone=` — the customer can view
   their booking with the reference and phone number, and also reschedule or
   cancel it.

**Checkpoint:** book a slot using only the API key, no login.

---

## Step 7 — Protect the public API from spam

1. Add a honeypot field in the public booking body — if it is filled, silently
   reject.
2. Validate the phone number properly with `libphonenumber-js`.
3. Limit how many bookings one phone number can make per day (e.g. 3).
4. Save the IP address on every public booking.

**Checkpoint:** a 4th booking from the same phone on the same day gives 429.

---

## Step 8 — Rate limiting

1. Create `middlewares/rateLimiters.js` with `express-rate-limit`.
2. Strict limits on login, forgot password and public booking (e.g. 5–10 per
   minute per IP). A moderate limit on the rest of the API.
3. Store counts in Redis with `rate-limit-redis`, so limits work across
   multiple server instances.
4. Return 429 with a clear message.

**Checkpoint:** hit login 11 times in a minute and get 429.

---

## Step 9 — Tighten security

1. Add `express-mongo-sanitize` against query injection.
2. CORS: allow the dashboard domain plus each business's own saved website
   domains (for the widget routes).
3. Limit the JSON body size (e.g. 100kb).
4. Make sure no route ever returns passwords, token hashes or API key hashes.
5. Go through every route once against the data-separation checklist from
   Phase 1.

**Checkpoint:** sending `{ "email": { "$gt": "" } }` to login gives 400 or
401, never a successful login.

---

## Step 10 — Analytics

1. `GET /api/analytics/overview?from=&to=` (owner only).
2. Return: bookings per day, bookings by service, bookings by staff,
   cancellation rate, no-show rate, busiest days and hours, new vs returning
   customers, and estimated revenue.
3. Use the aggregation pipeline, always grouping by the business's local
   timezone.

**Checkpoint:** numbers match what you count by hand for one small week.

---

## Step 11 — Platform admin

1. All routes under `/api/admin`, superadmin only.
2. List all businesses with plan, status and this month's usage.
3. View one business, suspend or reactivate it, change its plan manually.
4. Platform totals: businesses, bookings this month, SMS sent, active paid
   plans.
5. Create the first superadmin through a seed script, never through an API.

**Checkpoint:** suspend a business, and its owner immediately gets 403.

---

## Step 12 — Audit logs

1. Create `models/AuditLog.js` — `business`, `user`, `action`, `before`,
   `after` and the time.
2. Save a log for: plan changes, staff added or removed, API key regenerated,
   settings changed, bookings cancelled by the business.
3. `GET /api/audit-logs` — the owner sees their own business's log.

**Checkpoint:** regenerate the API key and see it in the audit log.

---

## Step 13 — Logging and error tracking

1. Replace `morgan` and `console.log` with `pino`. Logs should be JSON with a
   request ID, business ID and route.
2. Never log passwords, tokens or API keys.
3. Connect `@sentry/node` (free tier) so every 500 error is reported with
   details.

**Checkpoint:** force one error and see it in the Sentry dashboard.

---

## Step 14 — API documentation

1. Write OpenAPI comments for every route with `swagger-jsdoc` — body, query,
   headers, example responses and error codes.
2. Serve the docs at `/api/docs` with `swagger-ui-express`.
3. Write a separate short guide for businesses on how to use their API key and
   the public routes.

**Checkpoint:** open `/api/docs` in the browser and try one route from there.

---

## Step 15 — Automated tests

1. Set up `jest` with `supertest` and `mongodb-memory-server` (use its replica
   set version, so transactions work).
2. Write tests for: signup and login, role blocking, two-business data
   separation, the slot function (normal day, lunch break, holiday, buffer,
   timezone, DST), parallel double booking, reschedule and cancel rules, plan
   limits and the billing webhook.
3. All tests run with `npm test`.

**Checkpoint:** `npm test` passes on a fresh clone.

---

## Step 16 — Prepare for production

1. Separate databases, Redis and Stripe keys for development and production.
2. In production, never send stack traces or detailed errors.
3. Set `trust proxy` so rate limiting sees the real IP behind the host.
4. Add graceful shutdown — on `SIGTERM`, stop taking new requests, close the
   database and let the worker finish its running jobs.

**Checkpoint:** run with `NODE_ENV=production` and confirm a forced error shows
no stack trace.

---

## Step 17 — Deploy

1. Deploy the API and the worker as **two separate services** on Render or
   Railway.
2. Connect MongoDB Atlas and Upstash Redis. Add all variables in the host
   dashboard.
3. Point a sub-domain like `api.yourdomain.com` to the API.
4. Switch Stripe and Twilio to live keys only after the full testing below.

**Checkpoint:** `/api/health` on the live URL returns 200.

---

## Step 18 — Monitoring and backups

1. Add a free uptime monitor on the health-check route with alerts.
2. Check Sentry daily for the first two weeks.
3. Turn on daily backups in Atlas and test one restore.

**Checkpoint:** stop the server once and receive the downtime alert.

---

## Step 19 — Pilot businesses

1. Onboard 2–3 real businesses (a clinic, a salon, a tutor) free for the first
   month.
2. Set up their services, staff and hours together with them.
3. Track their no-show rate before and after reminders — this becomes your
   sales proof.
4. Collect feedback weekly and fix the top issues before charging.

**Checkpoint:** at least one real booking made by a real customer.

---

## Step 20 — Final end-to-end test

Run this full journey on production, one after another:

1. A new business signs up → the trial starts.
2. The owner adds services, staff and working hours.
3. A customer books through the public API with the API key.
4. The confirmation arrives.
5. The reminder arrives.
6. The customer confirms from the link.
7. Staff marks the booking completed.
8. Analytics shows the booking.
9. The owner upgrades the plan through checkout.
10. The billing webhook activates the plan.

---

## Common mistakes to avoid

- Activating the plan from the frontend's success page instead of the webhook.
- Registering the billing webhook route after `express.json()`, so the
  signature check always fails.
- Processing the same webhook event twice.
- Returning internal notes or other customers' data from public routes.
- Rate limits stored in memory, which reset on every deploy and do not work
  across instances.
- Logging passwords, tokens or full API keys.
- Running the worker and API as one service in production.
- Going live with real keys before testing everything in test mode.

---

## Hints (kindly see only after attempting)

- `express.raw({ type: "application/json" })` on only the billing webhook route
  gives you the raw body.
- `stripe.webhooks.constructEvent(rawBody, signature, secret)` verifies and
  parses in one call.
- `MongoMemoryReplSet` from `mongodb-memory-server` gives you a replica set for
  tests.
- `parsePhoneNumberFromString(phone, "IN")` returns `undefined` or an object
  with `isValid()`.
- In aggregation, `$dateToString` takes a `timezone` option — use the
  business's timezone there.

---

## Completion checklist

- [ ] The five conceptual questions answered in writing
- [ ] Phase 4 packages installed
- [ ] Plans seeded and limits enforced, SMS falls back to email
- [ ] Free trial with reminder emails and expiry job
- [ ] Stripe checkout and customer portal
- [ ] Billing webhook with signature check and duplicate protection
- [ ] Public widget API with API key
- [ ] Spam protection on public booking
- [ ] Redis-based rate limiting
- [ ] Security checks done, injection test passed
- [ ] Analytics in the business timezone
- [ ] Platform admin routes, superadmin from seed only
- [ ] Audit logs
- [ ] pino logging and Sentry
- [ ] Swagger docs at `/api/docs`
- [ ] `npm test` passing
- [ ] Production settings and graceful shutdown
- [ ] API and worker deployed separately
- [ ] Uptime monitor and backups
- [ ] Pilot businesses onboarded
- [ ] Final end-to-end journey passed on production
- [ ] Code pushed
