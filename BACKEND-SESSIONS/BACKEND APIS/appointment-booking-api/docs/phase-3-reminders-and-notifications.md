# Phase 3 — Reminders and Notifications

**Goal:** by the end of this phase, customers should get a confirmation and
timely reminders, should be able to confirm or cancel from the message itself,
and the business should be able to see who did not turn up.

**Estimated effort:** 4 to 5 sessions.

**Pre-requisites:** Phase 2 complete and tested, especially the reschedule and
cancel flow.

> Reminder: steps are given, solutions are not. Kindly attempt each step
> yourself and only then look at the hints section at the bottom.
>
> **New packages in this phase:** `bullmq`, `ioredis`, `node-cron`,
> `nodemailer`, `twilio`, `axios` and `handlebars`. Built-in `crypto` is used
> for signed links and webhook signatures.

---

## Step 0 — Understand before coding

Write down your answers to these:

1. Why should the booking API not wait for the SMS to be sent before replying?
2. What is a job queue? What is a "delayed job"?
3. Why does the worker run as a separate process from the API server?
4. What is the difference between a queue job and a cron job?
5. What is a webhook? Who calls whom?
6. Why do we sign the confirm/cancel links and the webhooks?

---

## Step 1 — Redis setup

1. Create a free Redis database on Upstash and copy its URL.
2. Add `REDIS_URL` to `.env` and `.env.example`.
3. Create `config/redis.js` which connects with `ioredis` and logs success or
   failure.

**Checkpoint:** the server starts and prints the Redis connected message.

---

## Step 2 — Email service

1. Set up SMTP details in `.env` — a Gmail app password for testing, Brevo free
   tier for real use.
2. Create `services/emailService.js` with one "send email" function, used
   everywhere.
3. Create one simple HTML layout with the business name and a footer.

**Checkpoint:** send yourself a test email from a small temporary route or
script.

---

## Step 3 — SMS service

1. Create a Twilio trial account, get a phone number and add the three values
   to `.env`.
2. Verify your own phone number in Twilio, because trial accounts can send only
   to verified numbers.
3. Create `services/smsService.js` with one "send SMS" function.
4. Keep WhatsApp as a later option through the same provider.

**Checkpoint:** an SMS reaches your phone.

---

## Step 4 — Message templates

1. Create default templates for: booking confirmation, reminder, reschedule
   notice, cancellation notice, and the owner's daily summary.
2. Each one has placeholders like customer name, service, staff, local date
   and time, business name, business phone and the confirm/cancel links.
3. Use `handlebars` to fill the placeholders.
4. Keep SMS templates short — one SMS segment (160 characters) where possible.

**Checkpoint:** fill a template with sample data and print it.

---

## Step 5 — Custom templates per business

1. Create `models/MessageTemplate.js` with `business`, `type`, `channel` and the
   template text. If a business has no custom one, the default is used.
2. Owner routes: list templates, update one, reset one to default.
3. Validate that required placeholders (like date and time) are not removed.
4. Add `POST /api/templates/preview` which fills a template with sample data.

**Checkpoint:** customise the reminder SMS and see the change in the preview.

---

## Step 6 — The Notification Log model

1. Create `models/NotificationLog.js`.
2. Fields: `business`, `booking`, `customer`, `channel` (email, sms,
   whatsapp), `type` (confirmation, reminder, etc.), `to`, `content`, `status`
   (queued, sent, failed, skipped), `providerId`, `error`, `attempts` and
   timestamps.

**Checkpoint:** the model loads.

---

## Step 7 — The job queue and worker

1. Create `jobs/queues.js` with a `notifications` queue.
2. Create `worker.js` in the root which processes jobs from this queue.
3. Each job carries only the booking ID, the message type and the channel —
   not the full data. The worker loads fresh data from the database when it
   runs, so old details are never sent.
4. Add the `worker` script in `package.json` (already given) and run it in a
   second terminal.

**Checkpoint:** add a test job and see the worker pick it up in the other
terminal.

---

## Step 8 — Instant confirmation

1. When a booking is created, add a confirmation job for SMS, and for email if
   the customer has one.
2. The booking API must reply immediately and not wait for sending.
3. Every send creates a Notification Log entry.

**Checkpoint:** create a booking and the SMS arrives within a few seconds,
while the API reply comes back at once.

---

## Step 9 — Schedule reminders

1. Add `reminderOffsets` to business settings, for example 24 hours and 2
   hours before.
2. When a booking is created, add one delayed job for each offset.
3. Skip any reminder whose time has already passed (for example a same-day
   booking and the 24-hour reminder).
4. Give each job an ID made from booking ID + reminder type, so that you can
   find and remove it later.

**Checkpoint:** temporarily set the offsets to 2 and 1 minutes, book a slot
3 minutes ahead, and see both reminders arrive at the right time.

---

## Step 10 — Reschedule and cancel for reminders

1. On reschedule, remove the old reminder jobs, create new ones for the new
   time, and send a reschedule notice.
2. On cancel, remove all pending reminder jobs and send a cancellation notice.
3. As an extra safety, the worker must skip sending (and log `skipped`) if the
   booking is no longer active when the job runs.

**Checkpoint:** cancel a booking with a reminder pending, and that reminder
never arrives.

---

## Step 11 — Retries and failure handling

1. Set each job to retry 3 times with an increasing gap (exponential backoff).
2. After the final failure, mark the log as `failed` with the error.
3. Add `GET /api/notifications?status=failed` for the owner, and
   `POST /api/notifications/:id/resend` to send one again.

**Checkpoint:** put a wrong Twilio token once, see three attempts and a
`failed` log, then fix it and resend.

---

## Step 12 — Confirm and cancel links

1. Create a signed, expiring token for each booking (sign the booking ID and an
   expiry with a secret using `crypto` HMAC, or a JWT with its own secret).
2. Add two links in the reminders: confirm and cancel.
3. `GET /api/public/bookings/:token/confirm` → marks the booking `confirmed`.
4. `GET /api/public/bookings/:token/cancel` → applies the cut-off rule and
   cancels.
5. Show a simple success or "link expired / invalid" response.

**Checkpoint:** click the confirm link from your phone and see the status
change. Change one character in the link and it must fail.

---

## Step 13 — Automatic no-show marking

1. Create `jobs/cron.js` with `node-cron`, started from the worker.
2. Every hour, find bookings whose end time has passed by a grace period
   (e.g. 30 minutes) and are still `pending` or `confirmed`.
3. Mark them `no_show` (or `completed`, if the business chose that as default
   in settings) and update the customer counts.

**Checkpoint:** create a booking in the past directly in the database, run the
job once by hand, and see it marked.

---

## Step 14 — Daily summary to owners

1. A cron job that runs every hour and checks each business's local time.
2. When it is the summary hour for that business (e.g. 8 pm local), email the
   owner the list of tomorrow's bookings grouped by staff, plus today's counts
   of completed, cancelled and no-show bookings.
3. Make sure each business gets only one summary per day.

**Checkpoint:** set the summary hour to the current hour and see the email
arrive once, not twice.

---

## Step 15 — Outgoing webhooks to businesses

1. Let the owner save one or more webhook URLs with the events they want:
   `booking.created`, `booking.rescheduled`, `booking.cancelled`,
   `booking.status_changed`. Generate a secret for each.
2. When an event happens, add a job to a `webhooks` queue.
3. The worker sends the booking data with `axios`, with a signature header made
   from the secret, so the business can verify it came from you.
4. Retry on failure and log every attempt.
5. Add `POST /api/webhooks/:id/test` which sends a test event.

**Checkpoint:** use a free request-catcher site as the URL, create a booking,
and see the event with the signature header arrive.

---

## Step 16 — Usage tracking

1. Create `models/Usage.js` — `business`, `month` (like `2026-12`), `emails`,
   `sms` and `bookings`.
2. Increase the counts every time one is sent or created.
3. `GET /api/usage` — the owner sees this month's numbers.

**Checkpoint:** send 2 SMS and see the count go up by 2.

---

## Step 17 — Real password emails

1. Replace the console log from Phase 1 with a real email for forgot password.
2. Send an invite email when the owner creates a staff user.

**Checkpoint:** the reset link arrives in the inbox and works.

---

## Step 18 — Testing matrix

Temporarily set the reminder offsets to a few minutes, then confirm all of
these:

1. Confirmation arrives on booking, by SMS and email.
2. Reminders arrive at the right local time.
3. Reschedule moves the reminders and sends a notice.
4. Cancel removes the reminders and sends a notice.
5. Confirm and cancel links work, and fail when used after expiry or tampered.
6. A forced failure retries 3 times, then shows as `failed`, then resend works.
7. No-show marking works.
8. Daily summary arrives once.
9. Webhook arrives with a valid signature.
10. Usage counts are correct.
11. The Notification Log has an entry for every single message.

---

## Common mistakes to avoid

- Sending the SMS inside the booking request and making the user wait.
- Putting the full booking data inside the job, and then sending old details
  after a reschedule.
- Forgetting to remove reminder jobs on cancel.
- Using the server's time instead of the business's local time in cron jobs.
- Running the worker inside the API server process.
- Keeping the Twilio and SMTP passwords in the code.
- Confirm/cancel links that never expire or are not signed.
- Not logging failed messages, and then nobody knows why reminders stopped.

---

## Hints (kindly see only after attempting)

- In BullMQ, `queue.add(name, data, { delay, jobId, attempts, backoff })` covers
  delay, custom ID and retries in one call.
- `queue.getJob(jobId)` then `job.remove()` removes a scheduled job.
- BullMQ needs `maxRetriesPerRequest: null` on the ioredis connection.
- For the HMAC signature: `crypto.createHmac("sha256", secret).update(body).digest("hex")`.
- To compare signatures safely, use `crypto.timingSafeEqual`.
- For one summary per day, save `lastSummarySentOn` (the local date) on the
  business.

---

## Completion checklist

- [ ] The six conceptual questions answered in writing
- [ ] Phase 3 packages installed, Redis connected
- [ ] Email and SMS services working
- [ ] Default templates and custom templates with preview
- [ ] Notification Log model
- [ ] Queue and separate worker process
- [ ] Instant confirmation without blocking the API
- [ ] Delayed reminders with custom job IDs
- [ ] Reminders moved on reschedule, removed on cancel
- [ ] Retries, failed list and resend
- [ ] Signed confirm and cancel links
- [ ] No-show cron job
- [ ] Daily summary, once per business per day
- [ ] Outgoing webhooks with signature and test route
- [ ] Usage tracking route
- [ ] Real password and invite emails
- [ ] Complete testing matrix passed
- [ ] Code pushed
