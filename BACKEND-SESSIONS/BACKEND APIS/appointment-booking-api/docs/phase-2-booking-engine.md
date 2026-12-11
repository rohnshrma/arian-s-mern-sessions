# Phase 2 — Booking Engine

**Goal:** by the end of this phase, a business should be able to set up its
services, staff timings and holidays, the API should show only the truly free
slots, and two bookings in the same slot should never be possible.

**Estimated effort:** 5 to 6 sessions. This is the hardest phase of the
project, so kindly do not rush it.

**Pre-requisites:** Phase 1 complete and tested. The two-business data
separation test must be passing.

> Reminder: steps are given, solutions are not. Kindly attempt each step
> yourself and only then look at the hints section at the bottom.
>
> **New packages in this phase:** `dayjs` (with its `utc`, `timezone`,
> `isBetween` and `customParseFormat` plugins) and `nanoid`.

---

## Step 0 — Decide the time rules first

Before writing a single line, write these rules in your notes. Every later step
follows them:

1. All booking times are saved in **UTC** in the database.
2. Working hours are saved as **local times** (like `"10:00"` to `"19:00"`),
   together with the business timezone.
3. Converting between local time and UTC happens **only** inside one helper
   file, `utils/time.js`.
4. The API always accepts and returns ISO date strings.

Then answer these in writing:

1. A salon in Toronto and a clinic in Gurugram both open at 10 am. Are those
   the same moment in UTC?
2. What happens to Toronto's clock on the daylight saving day in March?
3. Why is "check if free, then save" not enough to stop double bookings?

---

## Step 1 — The Service model

1. Create `models/Service.js`.
2. Fields: `business`, `name`, `description`, `duration` (minutes), `price`,
   `bufferAfter` (minutes for cleaning or notes), `capacity` (1 for a salon
   chair, more for a group class), `category`, `color`, `isActive` and
   `displayOrder`.
3. Keep duration between 5 and 480 minutes, and in multiples of 5. Price
   cannot be negative.

**Checkpoint:** the model loads and the limits are enforced.

---

## Step 2 — Service routes

1. Owner can create, update, deactivate and reorder services.
2. Owner and staff can list services.
3. Deleting a service with future bookings must be blocked with 409 — only
   deactivation is allowed then.
4. Every query includes the business ID.

**Checkpoint:** full service CRUD works in Postman, and business B cannot see
business A's services.

---

## Step 3 — The Staff Profile model

1. Create `models/StaffProfile.js`.
2. Fields: `business`, `user` (optional link to a staff login — some staff may
   not need a login), `displayName`, `designation`, `photoUrl`, `services`
   (array of Service references) and `isActive`.
3. A staff member can only be booked for services in their list.

**Checkpoint:** the model loads and populating `services` works.

---

## Step 4 — Staff Profile routes

1. Owner can create, update, assign or remove services, and deactivate staff.
2. When assigning services, check that every service belongs to the same
   business.
3. Listing should support showing only active staff who have at least one
   active service.

**Checkpoint:** assigning a service of another business gives 400.

---

## Step 5 — The Working Hours model

1. Create `models/WorkingHours.js`, one document per staff member.
2. Store a weekly schedule: for each day of the week, whether they work that
   day, and one or more time ranges. Example: Monday 10:00–13:00 and
   14:00–19:00 (the gap is the lunch break).
3. Also keep a business-level default schedule in the business `settings`,
   which new staff copy.

**Checkpoint:** save a schedule with a lunch break and read it back.

---

## Step 6 — Working Hours routes

1. Owner can set and update any staff member's weekly schedule. Staff can view
   their own.
2. Validate that each start is before its end.
3. Validate that time ranges on the same day do not overlap.

**Checkpoint:** an overlapping schedule like 10:00–14:00 and 13:00–18:00 gives
400.

---

## Step 7 — The Blocked Time model

1. Create `models/BlockedTime.js`.
2. Fields: `business`, `staff` (empty means the whole business is closed),
   `start`, `end` (both UTC), `reason` (holiday, leave, training, other) and
   `isFullDay`.
3. This covers public holidays, staff leave and one-off closures.

**Checkpoint:** the model loads.

---

## Step 8 — Blocked Time routes

1. Owner can add, list and remove blocked times.
2. For a full-day block, accept just the local date and convert it to the
   start and end of that day in the business timezone.
3. When a new block overlaps with existing bookings, do **not** delete those
   bookings. Save the block and return a warning with the list of affected
   bookings, so the owner can reschedule them.

**Checkpoint:** add a holiday on a day with one booking and see that booking in
the warning list.

---

## Step 9 — The timezone helper

1. Create `utils/time.js` with `dayjs` and its `utc` and `timezone` plugins.
2. Functions needed:
   - convert a local date and time in a given timezone to UTC
   - convert a UTC time to the business's local time
   - get the start and end of a local day in UTC
   - get the local weekday of a date
3. No other file should do timezone maths. Everyone calls these.

**Checkpoint:** test it with `Asia/Kolkata`, `America/Toronto`, and the
Canadian daylight saving date in March. 10:00 local should give the correct UTC
time on all of them.

---

## Step 10 — Business settings

1. In the business `settings`, add: `minNoticeMinutes` (e.g. 120),
   `maxAdvanceDays` (e.g. 60), `cancelCutoffHours` (e.g. 4), `slotStepMinutes`
   (15 or 30) and `requireApproval` (true means new bookings start as
   `pending`).
2. Create `GET /api/settings` and `PUT /api/settings` (owner only).
3. The slot logic in the next step must read from here, not from fixed values.

**Checkpoint:** change the slot step from 30 to 15 and save.

---

## Step 11 — The available slots logic

1. Create `services/slotService.js`. Keep all the logic here, not in the
   controller.
2. Input: business, service, staff and a local date.
3. Process, in this order:
   - get the staff member's working ranges for that weekday
   - convert them to UTC for that date
   - remove blocked times (staff-level and business-level)
   - remove existing active bookings, including their buffer time
   - split what is left into slots of (duration + buffer), moving forward by
     the slot step
   - remove slots in the past, slots before the minimum notice, and slots
     beyond the maximum advance days
4. Keep the core calculation as a plain function which takes data and returns
   slots, without touching the database. This makes it easy to test in Phase 4.

**Checkpoint:** for a staff member working 10:00–13:00 with a 30-minute
service and no bookings, you get 6 slots.

---

## Step 12 — The available slots routes

1. `GET /api/slots?serviceId=&staffId=&date=` — return each slot in both local
   time and UTC.
2. If `staffId` is `any`, combine all eligible staff and return each slot with
   the list of staff free at that time.
3. `GET /api/slots/dates?serviceId=&staffId=&month=` — return the dates in that
   month which have at least one free slot (for a calendar view).

**Checkpoint:** book a slot (after Step 16) and confirm it disappears from this
list.

---

## Step 13 — The Customer model

1. Create `models/Customer.js`.
2. Fields: `business`, `name`, `phone`, `email`, `notes`, `totalBookings`,
   `noShowCount`, `lastVisitAt` and timestamps.
3. Add a unique compound index on `business` + `phone`, so the same person
   booking again is matched to the same record.

**Checkpoint:** saving the same phone twice in one business gives a duplicate
error, but the same phone in another business is fine.

---

## Step 14 — Customer routes

1. Owner and staff can search customers by name or phone (with pagination).
2. View one customer with their booking history.
3. Edit notes.
4. Finding or creating a customer should also happen automatically during
   booking — make that a function in `services`.

**Checkpoint:** search by the last 4 digits of a phone number works.

---

## Step 15 — The Booking model

1. Create `models/Booking.js`.
2. Fields: `business`, `service`, `staff`, `customer`, `start`, `end` (UTC),
   `status` (enum: pending, confirmed, cancelled, completed, no_show),
   `source` (dashboard, widget, api), `price`, `customerNotes`,
   `internalNotes`, `cancelReason`, `cancelledBy`, `reference` (a short code
   for customers, made with `nanoid`) and `history` (an array of old times
   when rescheduled).
3. Add indexes on `business + staff + start` and on `business + start`.

**Checkpoint:** the model loads and the indexes show up in Atlas.

---

## Step 16 — Create booking

1. `POST /api/bookings`.
2. Validate the input. Check that the service and staff are active and linked
   to each other.
3. Recalculate that the chosen slot is still free. Never trust what the
   frontend says.
4. Find or create the customer.
5. Calculate the end time from duration. Set the status as `pending` or
   `confirmed` based on the `requireApproval` setting.
6. Save and return the booking with local times.

**Checkpoint:** a booking is created, and the same slot no longer shows as
free.

---

## Step 17 — Block double bookings properly

1. Checking and then saving is not enough, because two customers can book the
   same slot at the same moment.
2. Add a protection at the database level. One clean way: a separate
   `SlotLock` collection with a unique index on `staff` + `time`, where one lock
   is saved for every 5-minute block the booking covers. If any lock already
   exists, the insert fails.
3. Save the locks and the booking together inside a transaction, so that you
   never get locks without a booking or a booking without locks.
4. On cancel (Step 19), delete the locks so the slot becomes free again.
5. When the insert fails because of a duplicate, return 409 with "This slot is
   no longer available".

**Checkpoint:** send two identical booking requests at the same time (Postman
Runner with 2 parallel iterations, or a small script). Only one must succeed,
and the other must get 409.

---

## Step 18 — Reschedule

1. `PUT /api/bookings/:id/reschedule`.
2. Check that the booking is still active and the new slot is free (ignoring
   this booking's own time).
3. Inside a transaction, remove the old locks, add the new locks, push the old
   times into `history` and save the new times.
4. Block rescheduling after the cut-off time.

**Checkpoint:** reschedule works, the old slot becomes free, and the history
shows the old time.

---

## Step 19 — Cancel

1. `PUT /api/bookings/:id/cancel`.
2. Save who cancelled (business or customer), the reason and the time.
3. Apply the cut-off rule when the customer is cancelling.
4. Delete the locks so the slot becomes free immediately.

**Checkpoint:** after cancelling, the slot shows as free again.

---

## Step 20 — Status updates

1. `PUT /api/bookings/:id/status` — staff can mark `confirmed`, `completed` or
   `no_show`.
2. Allow only valid changes. Plan the table: pending → confirmed / cancelled,
   confirmed → completed / no_show / cancelled. A cancelled booking cannot
   become completed.
3. Update the customer's `totalBookings`, `noShowCount` and `lastVisitAt`.

**Checkpoint:** marking a cancelled booking as completed gives 400.

---

## Step 21 — Booking lists

1. `GET /api/bookings` with filters for date range, staff, service, status and
   customer, plus pagination and sorting.
2. `GET /api/bookings/today` — today's bookings in the business timezone.
3. `GET /api/bookings/calendar?weekStart=` — a week of bookings grouped by day
   and staff.
4. Staff users see only their own bookings, unless the owner allows otherwise.

**Checkpoint:** every filter works, and a staff user never sees another staff
member's bookings.

---

## Step 22 — Testing matrix

Confirm all of these in Postman:

1. Service CRUD, and delete blocked when future bookings exist → 409.
2. Staff with services, and a service from another business → 400.
3. Working hours with a lunch break → no slots during lunch.
4. Full-day holiday → no slots that day.
5. Half-day leave → slots only in the other half.
6. Empty day → all slots. Busy day → only the gaps.
7. Buffer time respected after each booking.
8. Minimum notice and past times → no slots.
9. Two businesses in different timezones → both correct.
10. The daylight saving date → correct times.
11. Parallel double booking → only one succeeds, the other 409.
12. Reschedule and cancel free the old slot.
13. Invalid status change → 400.
14. Every list filter works.

---

## Common mistakes to avoid

- Saving local times in the database instead of UTC.
- Doing timezone maths in more than one file.
- Using the server's own timezone anywhere. The server may be in the US while
  the business is in India.
- Trusting the slot sent by the frontend without checking again.
- Forgetting buffer time when checking overlaps.
- Deleting bookings when a holiday is added.
- Not deleting the slot locks on cancel, and then the slot stays blocked forever.
- Writing the slot logic inside the controller, where it cannot be tested.

---

## Hints (kindly see only after attempting)

- Two time ranges overlap when the first one starts before the second one ends
  **and** ends after the second one starts.
- `dayjs.tz("2026-12-15 10:00", "Asia/Kolkata")` gives a local time, and
  `.utc()` converts it.
- `insertMany` on the lock collection with `{ session }` inside the
  transaction will throw a duplicate key error (code 11000) when the slot is
  taken.
- Mongoose transactions need a replica set. MongoDB Atlas already is one, so
  they work there without any extra setup.
- For "any staff", run the slot function for each eligible staff member and
  merge the results by time.

---

## Completion checklist

- [ ] The time rules and three questions written down
- [ ] `dayjs` and `nanoid` installed
- [ ] Service model and routes, with the delete rule
- [ ] Staff Profile model and routes
- [ ] Working Hours with overlap validation
- [ ] Blocked Time with the affected bookings warning
- [ ] `utils/time.js` tested with two timezones and the DST date
- [ ] Business settings route, used by the slot logic
- [ ] Slot logic as a plain function inside `services`
- [ ] Slots route with "any staff" and the month dates route
- [ ] Customer model with the unique business + phone index
- [ ] Booking model with indexes and reference code
- [ ] Create booking re-checks the slot
- [ ] Slot locks with a transaction — parallel test passed
- [ ] Reschedule, cancel and status updates
- [ ] Booking lists with filters, today and calendar
- [ ] Complete testing matrix passed
- [ ] Code pushed
