# Appointment Booking & Reminder API: Build Plan

A multi-business backend (SaaS) for clinics, salons and tutors. Customers book time slots, double bookings are blocked, and reminders go out by email and SMS so fewer customers miss their appointments.

**Stack:** Node.js + Express + MongoDB + Redis

**Rule for the whole project:** Every step ends with testing in Postman before moving to the next step.

---

## Phase 1: Foundation, Multi-Business Setup & Auth

**Goal of this phase:** A business can sign up, its owner and staff can log in, and every piece of data is kept separate for each business.

### Steps

**1. Initialise the project**
Create a new Node.js project and a Git repository. Add a `.gitignore` so that `node_modules` and the `.env` file never get pushed. Add a `dev` script that restarts the server automatically on every save, and a `start` script for production.

**2. Plan the folder structure**
Create separate folders for `config` (database and environment settings), `models` (database schemas), `routes` (URL definitions), `controllers` (request handling), `services` (business logic such as slot calculation), `middleware` (auth, role checks, validation, errors), `jobs` (queues and scheduled tasks) and `utils` (small helpers). Keep the Express app setup and the server start in two different files so that the app can be tested later without starting the server.

**3. Set up environment variables**
Create a `.env` file for the port, database URL, JWT secrets, token expiry times and the frontend URL. Create a `.env.example` file with the same keys but no values, and commit only that one. Make the app stop at start-up with a clear message if any required variable is missing.

**4. Connect to MongoDB**
Create a free cluster on MongoDB Atlas, create a database user, and allow your IP address. Connect from the app on start-up. Log a clear message when the connection succeeds and stop the server when it fails. Test by starting the server and checking the log.

**5. Add the basic middleware**
Set up JSON body parsing, CORS (allow only your frontend URL for now), security headers, request logging in development mode and cookie parsing. Order matters, so add them before the routes.

**6. Add global error handling**
Create one custom error class that carries a message and an HTTP status code. Create a middleware at the end of the app that catches every error and always sends the same response shape (success flag, message and, in development only, the stack trace). Add a "route not found" handler for unknown URLs. Make sure async errors in controllers also reach this handler. Test by calling a wrong URL and by forcing an error in a route.

**7. Add a health-check route**
Create a `GET /api/health` route that returns the server status, the current time and whether the database is connected. This will be used later by the uptime monitor.

**8. Create the Business model (tenant)**
Fields: business name, business type (clinic / salon / tutor / other), unique slug (used in public booking links), email, phone, address, timezone (for example `Asia/Kolkata` or `America/Toronto`), currency, current plan, plan status, active/suspended flag and timestamps. Make the slug and email unique.

**9. Create the User model**
Fields: business reference, name, email, phone, password, role (`owner`, `staff`, `superadmin`), active flag, last login time, password changed time and timestamps. The same email must not be used twice. The password must never be returned in any API response. Superadmin belongs to the platform, not to any business.

**10. Hash passwords**
Hash the password automatically before a user is saved, but only when the password has changed. Add a model method to compare a plain password with the saved hash. Test by creating a user and checking in Atlas that the password is not stored in plain text.

**11. Build business signup**
`POST /api/auth/register-business`. One request takes business details and owner details together. Validate everything first. Create the business and the owner in one go so that a business is never created without an owner (if the second save fails, undo the first). Generate a slug from the business name and add a number if it is already taken. Return the business, the owner (without password) and tokens.

**12. Build login**
`POST /api/auth/login`. Find the user by email, check that the user and their business are both active, compare the password and return an access token (short expiry, e.g. 15 minutes) and a refresh token (long expiry, e.g. 7 days). Put the user ID, business ID and role inside the token. Send the refresh token in an HTTP-only cookie. Use the same error message for a wrong email and a wrong password. Update the last login time.

**13. Build refresh token and logout**
`POST /api/auth/refresh` reads the refresh token from the cookie, verifies it and gives a new access token. Save refresh tokens (hashed) in the database so that they can be cancelled. `POST /api/auth/logout` deletes the saved refresh token and clears the cookie. Test that a logged-out refresh token no longer works.

**14. Build "get my profile" and "change password"**
`GET /api/auth/me` returns the logged-in user and their business. `PATCH /api/auth/change-password` asks for the old password, checks it, saves the new one and cancels all old refresh tokens so other devices are logged out.

**15. Build forgot / reset password**
`POST /api/auth/forgot-password` creates a random reset token, saves its hashed version with a 15-minute expiry and emails a reset link (for now, log the link in the console; real email comes in Phase 3). `POST /api/auth/reset-password/:token` checks the token and expiry and saves the new password. Always return the same message whether or not the email exists.

**16. Create the protect middleware**
Read the access token from the `Authorization` header, verify it, load the user, and reject the request if the user is deleted, inactive, their business is suspended, or the password was changed after the token was issued. Attach the user and business ID to the request for the next handlers.

**17. Create the role middleware**
A middleware that takes a list of allowed roles and rejects everyone else with a 403. Example: only `owner` can add staff, both `owner` and `staff` can view bookings, only `superadmin` can see all businesses.

**18. Keep each business's data separate**
Every query for services, staff, bookings and customers must include the business ID taken from the logged-in user, never from the request body. Write a short checklist and follow it in every controller. Test by creating two businesses and confirming that business A can never read, edit or delete business B's data, even with the right record ID.

**19. Add staff accounts**
`POST /api/staff-users` (owner only) creates a staff login inside the same business with a temporary password, and later sends an invite email. Owner can list, deactivate and reactivate staff users. A deactivated user cannot log in.

**20. Generate a public API key for each business**
Create a random key with a recognisable prefix (for example `bk_live_`). Save only its hashed version and show the full key to the owner only once. Add routes for the owner to view the key's last 4 characters, regenerate it (old key stops working at once) and see when it was last used. This key will be used by the booking widget on the business's website.

**21. Add input validation**
Create a reusable validation middleware that checks body, params and query against a schema and returns all field errors in one clean response. Add schemas for every route built so far: valid email, phone format, password strength, allowed timezone values, allowed business types.

**22. Test Phase 1 end to end in Postman**
Create a Postman collection with environment variables for the base URL and token, and a script that saves the token automatically after login. Test: register, login, wrong password, refresh, logout, me, change password, forgot/reset password, staff creation, role blocks, suspended business, API key regenerate and the two-business data separation test.

### Packages
- `express`
- `mongoose`
- `dotenv`
- `cors`
- `helmet`
- `morgan`
- `cookie-parser`
- `bcryptjs`
- `jsonwebtoken`
- `zod` (or `joi`)
- `slugify`
- `nodemon` (dev)
- Built-in `crypto` (API keys and reset tokens)

---

## Phase 2: Services, Availability & Booking Engine

**Goal of this phase:** A business can set up its services, staff timings and holidays, and the system shows only truly free slots and never allows two bookings in the same slot.

### Steps

**1. Decide the time rules first**
Write down, before coding: all times are saved in UTC in the database; working hours are saved as local times (for example "10:00" to "19:00") with the business timezone; conversion to and from UTC happens only in one helper file; the API always accepts and returns ISO date strings. Every later step follows these rules.

**2. Create the Service model**
Fields: business reference, name, description, duration in minutes, price, buffer time after the appointment (cleaning or notes time), maximum bookings per slot (1 for a salon chair, more for a group class), category, colour (for calendars), active flag and display order.

**3. Build Service APIs**
Owner can create, update, deactivate and reorder services. Owner and staff can list them. Deleting a service that has future bookings must be blocked; only deactivation should be allowed. Validate duration (for example 5 to 480 minutes) and price (not negative).

**4. Create the Staff Profile model**
Fields: business reference, linked user (optional, since some staff may not need a login), display name, designation, photo URL, list of services they offer, active flag. A staff member can only be booked for services in their list.

**5. Build Staff Profile APIs**
Owner can create, update, assign or remove services, and deactivate staff. Public listing (later) should show only active staff with at least one active service.

**6. Create the Working Hours model**
For each staff member, a weekly schedule: day of week, whether they work that day, one or more time ranges (to allow a lunch break as a gap), for example Monday 10:00–13:00 and 14:00–19:00. Add an option for a business-level default schedule that new staff copy.

**7. Build Working Hours APIs**
Owner (and staff for themselves, if allowed) can set and update the weekly schedule. Validate that the start is before the end and that time ranges on the same day do not overlap.

**8. Create the Blocked Time model**
Fields: business reference, staff reference (empty means the whole business is closed), start date-time, end date-time, reason (holiday, leave, training), and whether it is a full day. This covers public holidays, staff leave and one-off closures.

**9. Build Blocked Time APIs**
Owner can add, list and remove blocked times. When a new block overlaps with existing bookings, do not delete those bookings; return a warning with the list of affected bookings so the owner can reschedule them.

**10. Build the timezone helper**
One helper file with functions to: convert a local date and time in a given timezone to UTC; convert UTC to the business's local time; get the start and end of a local day in UTC; and check whether a date falls on a given weekday locally. Test it with Indian time, Canadian time and a date when daylight saving changes in Canada.

**11. Build the available slots logic**
Input: business, service, staff (or "any staff") and date. Process: get the staff's working hours for that weekday, remove breaks, remove blocked times, remove existing active bookings (with their buffer time), then split what is left into slots based on service duration plus buffer. Also remove slots that are in the past, slots too close to now (a minimum notice period, e.g. 2 hours) and slots too far ahead (a maximum advance booking period, e.g. 60 days). Keep this logic in a service file, separate from the controller.

**12. Build the available slots API**
`GET /api/slots?serviceId=&staffId=&date=`. Return slots in the business's local time and in UTC. If "any staff" is chosen, combine all eligible staff and return each slot with the staff members free at that time. Add a second route that returns, for a whole month, which dates have at least one free slot (for a calendar view).

**13. Create the Customer model**
Fields: business reference, name, phone, email, notes, total bookings, total no-shows, last visit date and timestamps. Phone number plus business must be unique, so the same person booking again is matched to the same record.

**14. Build Customer APIs**
Owner and staff can search customers by name or phone, view a customer's details and booking history, and edit notes. Finding or creating a customer should happen automatically during booking.

**15. Create the Booking model**
Fields: business, service, staff, customer, start time (UTC), end time (UTC), status (`pending`, `confirmed`, `cancelled`, `completed`, `no_show`), source (`dashboard`, `widget`, `api`), price at the time of booking, customer notes, internal notes, cancellation reason, cancelled by, and a short booking reference code for customers. Add indexes on business + staff + start time, and on business + start time.

**16. Build the create booking API**
`POST /api/bookings`. Validate the input, check that the service and staff are active and linked, recalculate that the chosen slot is still free (never trust what the frontend sends), find or create the customer, calculate the end time from duration, and save the booking. Return the booking with local times.

**17. Block double bookings properly**
Checking availability and then saving is not enough, because two customers can book the same slot at the same moment. Add a database-level protection, such as a unique index on a staff + slot key, or a transaction that re-checks overlap inside it. Test by sending two identical booking requests at the same time (Postman Runner or a small script) and confirming that only one succeeds and the other gets a clear "slot no longer available" error.

**18. Build the reschedule API**
`PATCH /api/bookings/:id/reschedule`. Check that the booking is still active and the new slot is free (ignoring the booking itself), then update times. Keep a history of old times on the booking. Block rescheduling after the business's cut-off time (for example less than 4 hours before).

**19. Build the cancel API**
`PATCH /api/bookings/:id/cancel`. Save who cancelled (business or customer), the reason and the time. Apply the cancellation cut-off rule for customers. The slot must become free again immediately.

**20. Build status update APIs**
Staff can mark a booking as `confirmed`, `completed` or `no_show`. Allow only valid status changes (for example a cancelled booking cannot be marked completed). Update the customer's total bookings and no-show count.

**21. Build booking list APIs**
`GET /api/bookings` with filters for date range, staff, service, status and customer, plus pagination and sorting. Add a "today" route and a "calendar" route that returns bookings for a week grouped by day and staff. Staff users should see only their own bookings unless the owner allows otherwise.

**22. Add business settings**
A settings object on the business: minimum booking notice, maximum advance days, cancellation cut-off hours, slot step (every 15 or 30 minutes), whether bookings need manual approval (`pending` first) and default reminder timings (used in Phase 3). Build a route for the owner to update these, and make the slot logic read from here instead of fixed values.

**23. Test Phase 2 end to end**
Test: service CRUD, staff with services, working hours with a lunch break, full-day holiday, half-day leave, slots for an empty day, slots for a busy day, buffer time, minimum notice, past dates, two businesses in different timezones, the daylight saving date, the parallel double-booking test, reschedule, cancel, status changes and every list filter.

### Packages
- `dayjs` (with `utc`, `timezone`, `isBetween` and `customParseFormat` plugins) or `luxon`
- `mongoose` (indexes and transactions)
- `zod`
- `nanoid` (short booking reference codes)

---

## Phase 3: Reminders, Notifications & No-Show Tracking

**Goal of this phase:** Customers get a confirmation and timely reminders, can confirm or cancel from the message, and the business can see who did not turn up.

### Steps

**1. Set up Redis**
Create a free Redis database on Upstash. Add the Redis URL to `.env`. Connect on start-up and log success or failure. Redis will hold the job queue for scheduled messages.

**2. Set up the email service**
Configure an email sender with SMTP (Gmail app password for testing, Brevo free tier for real use). Create one email service file with a single "send email" function used everywhere. Create a simple HTML template layout with the business name, logo placeholder and footer. Test by sending yourself a test email.

**3. Set up the SMS service**
Create a Twilio trial account, get a phone number and add the credentials to `.env`. Create one SMS service file with a single "send SMS" function. Note that trial accounts can only send to verified numbers. Keep WhatsApp as an option through the same provider later.

**4. Create message templates**
Templates for: booking confirmation, reminder, reschedule notice, cancellation notice, and the daily summary for the owner. Each template has placeholders such as customer name, service name, staff name, local date and time, business name, business phone and the confirm/cancel link. Keep SMS templates short (one SMS segment where possible).

**5. Let each business customise templates**
Save custom templates per business with a fallback to the default ones. Owner can view, edit and reset templates. Validate that required placeholders are not removed. Add a "preview" route that fills the template with sample data.

**6. Create the Notification Log model**
Fields: business, booking, customer, channel (email/SMS/WhatsApp), type (confirmation, reminder, etc.), recipient, message content, status (`queued`, `sent`, `failed`), provider message ID, error message, number of attempts and timestamps.

**7. Set up the job queue**
Create a notifications queue and a worker that processes jobs. Each job carries only the booking ID and message type, not the full data; the worker loads fresh data from the database when it runs, so it never sends old details. Run the worker as a separate process (separate start script) so it can be scaled on its own later.

**8. Send the confirmation instantly**
When a booking is created, add a confirmation job to the queue for both email (if email exists) and SMS. The booking API must not wait for the message to be sent; it should reply to the user immediately.

**9. Schedule reminders**
When a booking is created, add delayed jobs for each reminder timing in the business settings (for example 24 hours before and 2 hours before). Skip any reminder whose time has already passed (for example a same-day booking). Give each job an ID based on booking ID + reminder type so it can be found later.

**10. Handle reschedule and cancel for reminders**
On reschedule, remove the old reminder jobs and create new ones for the new time, and send a reschedule notice. On cancel, remove all pending reminder jobs and send a cancellation notice. As an extra safety check, the worker should skip sending if the booking is no longer active when the job runs.

**11. Add retries and failure handling**
Set each job to retry 3 times with an increasing gap. After the final failure, mark the log as `failed` with the error. Add a route for the owner to see failed notifications and resend one manually.

**12. Add confirm / cancel links in messages**
Create a signed, expiring token for each booking and add two public links in reminders: confirm and cancel. `GET /api/public/bookings/:token/confirm` marks the booking `confirmed`; the cancel link applies the cut-off rule and cancels. Show a simple success or "link expired" response. The token must work only for that one booking.

**13. Mark no-shows automatically**
A scheduled job that runs every hour and finds bookings whose end time has passed by a set grace period and are still `pending` or `confirmed`. Mark them `no_show` (or `completed`, if the business chooses that as default) and update customer counts. Make sure it processes each business in its own timezone.

**14. Send the daily summary to owners**
A scheduled job that, for each business, at a fixed local time (e.g. 8 pm), emails the owner the list of tomorrow's bookings grouped by staff, plus today's counts of completed, cancelled and no-show bookings.

**15. Send outgoing webhooks to businesses**
Let the owner save a webhook URL and choose events (booking created, rescheduled, cancelled, status changed). When an event happens, add a job that sends the booking data to that URL with a signature header made from a secret, so the business can verify it came from you. Retry on failure and log every attempt. Add a "send test event" route.

**16. Track usage per business**
Count emails and SMS sent per business per month. Store it in a usage collection. These numbers will be used for plan limits and billing in Phase 4. Add a route for the owner to see this month's usage.

**17. Hook up password emails**
Replace the console log from Phase 1 with real emails for forgot password and staff invites, using the same email service and templates.

**18. Test Phase 3 end to end**
For testing, temporarily change reminder timings to a few minutes. Test: confirmation on booking, reminders arriving at the right local time, reschedule moving reminders, cancel removing them, confirm and cancel links (valid, used and expired), retry on a forced failure, no-show marking, the daily summary, webhook delivery with signature, and usage counts. Check the Notification Log after each test.

### Packages
- `bullmq`
- `ioredis`
- `node-cron`
- `nodemailer`
- `twilio`
- `axios` (outgoing webhooks)
- `handlebars` (message templates)
- Built-in `crypto` (signed links and webhook signatures)

---

## Phase 4: SaaS Layer, Security, Docs & Launch

**Goal of this phase:** Businesses pay a monthly fee, limits are enforced per plan, the public widget API is safe to expose, and the product is live with a few real pilot customers.

### Steps

**1. Define the plans**
Create a Plan model or config with: name (Free, Basic, Pro), monthly price in each currency, maximum staff, maximum bookings per month, maximum SMS per month, whether webhooks are included, whether custom templates are included, and trial days. Keep it editable without code changes.

**2. Enforce plan limits**
Create a middleware that checks the business's plan before actions that use a limit: adding staff, creating bookings, sending SMS, enabling webhooks. When a limit is reached, return a clear error that says which limit and suggests an upgrade. For SMS, when the limit is reached, fall back to email only and log it, instead of failing the booking.

**3. Add a free trial**
On signup, start a trial (for example 14 days) with Pro features. Save trial start and end dates. A daily job emails reminders 3 days and 1 day before the trial ends, and moves the business to the Free plan when it expires without payment.

**4. Integrate subscription billing**
Create products and prices in the payment provider (test mode first). Build `POST /api/billing/checkout` that creates a checkout session for the chosen plan and returns the payment link. Save the provider's customer ID and subscription ID on the business. Add a route to open the customer billing portal so owners can update cards or cancel themselves.

**5. Handle billing webhooks**
`POST /api/webhooks/billing`. Verify the provider's signature using the raw request body. Handle: payment successful (activate or extend plan), payment failed (mark as `past_due` and email the owner), subscription cancelled (move to Free at the end of the period), plan changed (update limits). Make the handler safe to run twice for the same event by saving processed event IDs.

**6. Build the public widget API**
Routes under `/api/public/:businessSlug/` that work with the API key instead of a login: get business info, list active services, list staff for a service, get available dates and slots, and create a booking. Only return the fields the widget needs, never internal notes or other customers' data. Add a public route to view, reschedule or cancel a booking using the booking reference and phone number.

**7. Protect the public API from spam**
Add a simple honeypot field or a free captcha check on public booking. Limit how many bookings one phone number can make per day. Validate phone numbers properly. Log the IP address and source on every public booking.

**8. Add rate limiting**
Strict limits on login, forgot password and public booking routes (for example 5–10 requests per minute per IP). Moderate limits on the rest of the API. Use Redis to store counts so limits work across multiple server instances. Return a clear "too many requests" message.

**9. Tighten security**
Sanitise inputs against database query injection. Allow CORS for the dashboard domain plus each business's own saved website domains for the widget. Limit request body size. Make sure no route ever returns passwords, token hashes or API key hashes. Review every route once against the data-separation checklist from Phase 1.

**10. Build analytics APIs**
For the owner: bookings per day for a date range, bookings by service, bookings by staff, cancellation rate, no-show rate (before and after using reminders), busiest days and hours, new vs returning customers and estimated revenue. Calculate these with database aggregation, always in the business's timezone.

**11. Build platform admin APIs**
For `superadmin` only: list all businesses with plan, status and usage; view one business's details; suspend or reactivate a business; change a plan manually; view platform totals (businesses, bookings this month, SMS sent, monthly revenue).

**12. Add audit logs**
Save important actions: plan changes, staff added or removed, API key regenerated, settings changed, bookings cancelled by the business. Fields: business, user, action, old value, new value, time. Owner can view their own business's log.

**13. Add structured logging and error tracking**
Replace console logs with a proper logger that writes JSON logs with request ID, business ID and route. Connect error tracking (free tier) so every server error is reported with details. Make sure passwords and tokens are never logged.

**14. Write API documentation**
Document every route with request body, query params, headers, example responses and error codes. Serve the docs at `/api/docs`. Write a separate short guide for businesses on how to use their API key and embed the widget.

**15. Write automated tests**
Set up a separate test database. Write tests for: signup and login, role blocking, data separation between two businesses, slot calculation (normal day, lunch break, holiday, buffer, timezone, daylight saving), double-booking under parallel requests, reschedule and cancel rules, plan limits and billing webhook handling. Run all tests with one command.

**16. Prepare for production**
Create separate dev and production databases, Redis and payment keys. Add a `NODE_ENV` check so stack traces and detailed errors never show in production. Set trust proxy so rate limiting sees real IPs behind the host. Add graceful shutdown so the server and worker finish running jobs before stopping.

**17. Deploy**
Deploy the API and the worker as two separate services on Render or Railway (free/low-cost tier). Connect MongoDB Atlas and Upstash Redis. Add all environment variables in the host dashboard. Point a sub-domain (for example `api.yourdomain.com`) to the API. Switch billing and SMS to live keys only after full testing.

**18. Set up monitoring**
Add a free uptime monitor on the health-check route with email or WhatsApp alerts. Check error tracking daily for the first two weeks. Set up daily automated database backups (Atlas) and test one restore.

**19. Launch with pilot businesses**
Onboard 2–3 real businesses (a clinic, a salon, a tutor) free for the first month. Set up their services, staff and hours with them. Track their no-show rate before and after reminders; this becomes your sales proof. Collect feedback weekly and fix the top issues before charging.

**20. Final end-to-end test**
Run the full journey on production: new business signs up → trial starts → owner adds services, staff and hours → customer books through the public API → confirmation arrives → reminder arrives → customer confirms from link → booking marked completed → analytics updates → owner upgrades plan through checkout → billing webhook activates the plan.

### Packages
- `stripe` (international clients) or `razorpay` (Indian clients)
- `express-rate-limit`
- `rate-limit-redis` (or `rate-limiter-flexible`)
- `express-mongo-sanitize`
- `libphonenumber-js` (phone validation)
- `swagger-ui-express`
- `swagger-jsdoc`
- `pino` (or `winston`)
- `@sentry/node`
- `jest`
- `supertest`
- `mongodb-memory-server` (test database)
