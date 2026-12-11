# Appointment Booking & Reminder API

This is an advanced practice project for our backend sessions. We will build one
proper, real-world appointment booking backend, step by step, phase by phase.
The same API can be sold as a monthly SaaS to clinics, salons and tutors, so
treat it like a real product and not like a classroom exercise.

Kindly note one thing before starting: **this folder contains only the steps, not
the solutions.** No code is given anywhere in these documents. Each phase tells
you *what* has to be built and *in which order*, and you have to write the code
yourself. Only then the learning will happen properly.

## The problem we are solving

Small businesses lose a lot of money because customers book an appointment and
then simply do not turn up. Two bookings in the same slot is another daily
headache. This API solves both:

- customers can book only those time slots which are actually free
- two people can never book the same slot, not even at the same second
- confirmations and reminders go out by email and SMS automatically
- the business can see who came, who cancelled and who did not turn up

## Packages for this project

Unlike the inventory project, this one goes beyond what we have done in class.
Each package is introduced in the phase where it is needed. Kindly do not
install all of them on day one.

| Package | Phase | Why |
|---------|-------|-----|
| `express` | 1 | the server and the routing |
| `mongoose` | 1 | the models, queries, indexes and transactions |
| `dotenv` | 1 | reading the `.env` file |
| `morgan` | 1 | request logging in the console |
| `cors` | 1 | allowing only our frontend and widget domains |
| `helmet` | 1 | security headers |
| `cookie-parser` | 1 | reading the refresh token cookie |
| `bcryptjs` | 1 | hashing the password |
| `jsonwebtoken` | 1 | access and refresh tokens |
| `zod` | 1 | validating body, params and query |
| `slugify` | 1 | making the business slug from the name |
| `nodemon` | 1 | dev dependency, restarts the server on save |
| `dayjs` | 2 | date and time handling, with the `utc` and `timezone` plugins |
| `nanoid` | 2 | short booking reference codes |
| `bullmq` | 3 | the job queue for confirmations and reminders |
| `ioredis` | 3 | the Redis connection used by the queue |
| `node-cron` | 3 | scheduled jobs like no-show marking and daily summary |
| `nodemailer` | 3 | sending emails |
| `twilio` | 3 | sending SMS (and WhatsApp later) |
| `axios` | 3 | sending outgoing webhooks to businesses |
| `handlebars` | 3 | filling message templates |
| `stripe` | 4 | subscription billing (`razorpay` if selling to Indian businesses) |
| `express-rate-limit` | 4 | blocking too many requests |
| `rate-limit-redis` | 4 | storing rate limit counts in Redis |
| `express-mongo-sanitize` | 4 | blocking query injection |
| `libphonenumber-js` | 4 | proper phone number validation |
| `swagger-ui-express` | 4 | serving the API docs |
| `swagger-jsdoc` | 4 | writing the API docs as comments |
| `pino` | 4 | structured logging |
| `@sentry/node` | 4 | error tracking |
| `jest` | 4 | dev dependency, automated tests |
| `supertest` | 4 | dev dependency, calling the API inside tests |
| `mongodb-memory-server` | 4 | dev dependency, a throwaway database for tests |

Built-in `crypto` from Node is also used for API keys, reset tokens, signed
links and webhook signatures. No installation is needed for that.

**Free services you will need** (all have a free tier, no card needed for most):
MongoDB Atlas, Upstash Redis, a Gmail app password or Brevo for email, a Twilio
trial account for SMS, a Stripe test account, Render or Railway for deployment,
and Sentry for error tracking.

## Patterns carried over from our earlier projects

- ES modules (`import` / `export`), with `"type": "module"` in `package.json`
- `config()` from dotenv at the top of `server.js`
- `connectDB()` in `config/db.js`, with try/catch and `process.exit(1)`
- `Router()` with `router.route("/").get().post()` style chaining
- The same response shape everywhere — `{ data, status, message }`
- Correct status codes — 200, 201, 400, 401, 403, 404, 409, 429
- The `protect` middleware reading the `Bearer` token from
  `req.headers.authorization`

## New things you will learn in this project

Multi-business (multi-tenant) data, refresh tokens, a global error handler,
validation with a library, timezones, slot calculation, double-booking
protection with indexes and transactions, job queues, scheduled jobs, email and
SMS, signed links, webhooks (both sending and receiving), subscription billing,
rate limiting, API documentation, automated tests, deployment and monitoring.

## Phases

| # | Phase | File | What you will practise |
|---|-------|------|------------------------|
| 1 | Setup and auth | [docs/phase-1-setup-and-auth.md](docs/phase-1-setup-and-auth.md) | Project setup, error handling, business signup, staff roles, access and refresh tokens, API keys, keeping each business's data separate |
| 2 | Booking engine | [docs/phase-2-booking-engine.md](docs/phase-2-booking-engine.md) | Services, staff, working hours, holidays, timezones, free slot calculation, bookings, double-booking protection |
| 3 | Reminders and notifications | [docs/phase-3-reminders-and-notifications.md](docs/phase-3-reminders-and-notifications.md) | Redis, job queue, email, SMS, templates, reminders, confirm/cancel links, no-show marking, outgoing webhooks |
| 4 | SaaS and launch | [docs/phase-4-saas-and-launch.md](docs/phase-4-saas-and-launch.md) | Plans and limits, trial, Stripe billing, public widget API, rate limiting, analytics, admin, docs, tests, deployment |

Please do them strictly in this order. Phase 2 assumes Phase 1 is finished and
tested, Phase 3 assumes Phase 2, and so on.

## Ground rules for this project

1. One phase at a time. Do not mix.
2. Test every single endpoint in Postman before moving ahead. "Code likh diya"
   is not the same thing as "endpoint working hai".
3. No secrets in the repository. Everything sensitive goes in `.env`, and `.env`
   is already inside `.gitignore`. Keep a `.env.example` with only the key names.
4. Keep the folder structure as shown below. Business logic goes in `services`,
   not inside the controllers.
5. Every query must be scoped to the logged-in user's business. One business
   seeing another business's data is the worst bug this project can have.
6. All times are saved in UTC. Conversion to local time happens only in one
   helper file.
7. Status codes have to be correct. Each one has its own meaning, kindly use
   them accordingly.
8. Error messages should be in plain English, same style as the TDL project.

## What is already given to you

Only two files are kept ready in this folder, nothing else:

- `package.json` — the name, `"type": "module"` and the `start`, `dev`,
  `worker` and `test` scripts are already written. The `dependencies` and
  `devDependencies` are **deliberately left empty**, because installing the
  correct packages is part of each phase. Once you install them with npm, these
  sections will fill up on their own.
- `.gitignore` — `node_modules`, `.env` and the usual log and OS files are
  already listed, so that you do not push them by mistake on day one.

Everything else has to be created by you as the phases proceed.

## Folder structure

Make the folders as you need them, not all on day one:

```
appointment-booking-api/
├── config/          db, redis and environment settings
├── controllers/     request handling only
├── docs/            these phase documents
├── jobs/            queues, the worker and scheduled jobs   (Phase 3)
├── middlewares/     protect, roles, validation, errors, limits
├── models/          mongoose schemas
├── routes/          URL definitions
├── services/        business logic — slots, bookings, email, SMS, billing
├── tests/           automated tests                         (Phase 4)
├── utils/           small helpers — time, tokens, errors
├── .env
├── .env.example
├── .gitignore
├── app.js           the express app (no listen here)
├── package.json
├── server.js        starts the server
└── worker.js        starts the queue worker                 (Phase 3)
```

## Definition of "done"

A phase is to be treated as complete only when all of the below are true:

- Every endpoint mentioned in that phase is working in Postman.
- Wrong input gives a proper 4xx response, not a 500 and not a crash.
- Business A can never read, edit or delete business B's data.
- The server does not crash on any of the test cases listed in that document.
- The code is committed and pushed.
- You are able to explain each file's purpose in your own words.

## Submission

Record a short screen recording of your Postman collection running, phase
wise, and share the repository link. For Phase 3, also show the email and SMS
actually arriving. The checklist at the end of each document will be used for
evaluation.

All the best. This is a big project, so kindly do not rush it — one step
properly done is better than five steps half done.
