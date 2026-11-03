// =====================================================================
//  CLASSWORK ASSIGNMENT: "Month-End Admissions Closing Tool"
// =====================================================================
//
//  THE SCENARIO
//  ------------
//  You work as the backend developer for a coaching institute. On the
//  last day of every month the office manager does a "month-end closing"
//  by hand: they open the huge students.csv export (100,000 rows), count
//  how many students joined each course, add up the fees, write a small
//  report for the director, zip the raw CSV so it takes less space, keep
//  a history of every month's numbers, and tidy up the old files. It
//  takes them a whole afternoon and they make mistakes.
//
//  Your job is to automate the whole closing with ONE Node.js script
//  that the manager runs with:   node classwork-assignment.js
//
//  When the script finishes, the project should contain a folder like
//  reports/2026/october/ holding a readable text report, a JSON summary
//  and a compressed copy of the CSV. A history file (closing-history.json)
//  in the project root should gain one new entry every time the script
//  runs, and the console should show live progress messages announced
//  through events (as if other departments were "listening" for them).
//  The script must never load the full CSV into memory at once. It must
//  read it line by line, because next year the file could be 10x bigger.
//
//  Use only what we covered today: fs/promises, fs (sync check), path,
//  JSON read/write, EventEmitter, streams, pipeline, zlib and readline.
//  Do NOT install any npm package.
// =====================================================================

// ----------------------------- IMPORTS -------------------------------
// (Already done for you. Read what each one is for before you start.)

import {
  readFile, //  reads a whole (small) file into a string -> use for JSON files
  writeFile, // creates or overwrites a file with the given text
  mkdir, //     creates a folder; { recursive: true } creates nested folders too
  readdir, //   lists the names inside a folder; { withFileTypes: true } gives file/folder info
  stat, //      gives file details: size (bytes), mtime (last modified), isFile(), isDirectory()
  access, //    throws if a file is missing -> use inside try/catch to check existence
  copyFile, //  copies a file to a new name/location (original stays)
  rename, //    renames OR moves a file
  unlink, //    deletes a single file
  rm, //        deletes files or whole folders ({ recursive: true, force: true })
} from "node:fs/promises";

import {
  existsSync, //         quick true/false check if a path exists (synchronous)
  createReadStream, //   reads a file piece by piece (the "tap")
  createWriteStream, //  writes a file piece by piece (the "bucket")
} from "node:fs";

import path from "node:path"; // path.join() builds paths safely, path.extname() gives ".csv", ".gz" etc.

import { EventEmitter } from "node:events"; // .on() listen every time, .once() listen only first time, .emit() fire an event

import { pipeline } from "node:stream/promises"; // connects streams (read -> transform -> write) and waits until done

import { createGzip } from "node:zlib"; // a transform stream that compresses data (the "filter")

import { createInterface } from "node:readline"; // turns a read stream into lines you can loop with "for await"

// ----------------------------- CONSTANTS -----------------------------
// (Given to you. Use these instead of typing paths again and again.)

const SOURCE_CSV = "students.csv";
const HISTORY_FILE = "closing-history.json";
const MONTH = "october";
const YEAR = "2026";
const REPORT_DIR = path.join("reports", YEAR, MONTH);

// =====================================================================
//  STEPS: write your code below each step. No solutions are given.
// =====================================================================

// STEP 1: Create the "office" event system
//   - Create an EventEmitter called `office`.
//   - Register listeners using .on() for these events:
//       "closing:start"   -> log "Month-end closing started for <month> <year>"
//       "closing:counted" -> log the course-wise counts it receives
//       "closing:archived"-> log the name of the .gz file created
//       "closing:done"    -> log "Closing finished. Director notified."
//   - Register ONE listener using .once() on "closing:start" that logs
//     "Accounts team informed (only once)". Think about why .once() fits here.
//   - Emit "closing:start" now.

// STEP 2: Make sure the source file exists before doing anything
//   - Use existsSync() to do a quick check on SOURCE_CSV.
//   - Then ALSO check it with access() inside try/catch (practice both ways).
//   - If it is missing, log a clear error message and stop the script
//     (hint: process.exit(1)).

// STEP 3: Show file information
//   - Use stat() on SOURCE_CSV and log:
//       * size in bytes AND in MB (rounded to 2 decimals)
//       * whether it is a file
//       * when it was last modified

// STEP 4: Prepare the report folder
//   - Create REPORT_DIR using mkdir with the recursive option.
//   - Running the script twice should NOT crash here.

// STEP 5: Read the CSV line by line (streams + readline)
//   - Create a readline interface on a read stream of SOURCE_CSV.
//   - Loop through it with "for await".
//   - Skip the header line (name,course,fee).
//   - For every row, split it by "," and keep track of:
//       * total number of students
//       * number of students per course (use an object like { Mern: 0, ... })
//       * total fee collected per course
//       * total fee collected overall
//   - Remember: the fee comes as text, convert it to a number.
//   - When the loop ends, emit "closing:counted" with your counts object.

// STEP 6: Write the human-readable report
//   - Build a multi-line text report for the director, for example:
//         MONTH-END REPORT : October 2026
//         Total students   : ...
//         Mern             : ... students | Rs ...
//         Data Analytics   : ... students | Rs ...
//         Total revenue    : Rs ...
//         Generated at     : <current date/time>
//   - Save it as "report.txt" inside REPORT_DIR (use path.join).

// STEP 7: Write the JSON summary
//   - Create a summary object with month, year, totals, per-course data
//     and a generatedAt timestamp (new Date().toISOString()).
//   - Save it as "summary.json" inside REPORT_DIR, pretty-printed
//     (JSON.stringify with 2 spaces).

// STEP 8: Maintain the closing history (JSON store pattern)
//   - Write a function loadHistory() that reads HISTORY_FILE and parses it.
//     If the file does not exist yet (err.code === "ENOENT") return [].
//   - Write a function saveHistory(history) that writes it back pretty-printed.
//   - Load the history, push this month's summary into it, save it.
//   - Log how many closings have been recorded so far.
//   - Run the script 2-3 times and check that the history keeps growing.

// STEP 9: Archive the raw CSV (pipeline + gzip)
//   - Using pipeline(), connect:
//       read stream of SOURCE_CSV  ->  createGzip()  ->  write stream to
//       REPORT_DIR/students-<month>-<year>.csv.gz
//   - After it finishes, use stat() on the .gz file and log how much
//     smaller it is compared to the original (in % saved).
//   - Emit "closing:archived" with the archive file name.

// STEP 10: Backup and rotate the history file
//   - Use copyFile() to make "closing-history.backup.json" from HISTORY_FILE.
//   - Then use rename() to MOVE that backup into REPORT_DIR
//     (so each month folder keeps its own snapshot of history).

// STEP 11: Verify what was produced
//   - Use readdir() on REPORT_DIR with { withFileTypes: true }.
//   - Log every entry as "<name> (file)" or "<name> (folder)".
//   - Then, using path.extname(), log ONLY the files that are ".json"
//     and separately the ones that are ".gz".

// STEP 12: Clean up temporary files
//   - Create a temporary file "temp-closing.lock" at the very start of the
//     closing (go back and add that to STEP 4) to show "closing in progress".
//   - Here at the end, delete it with unlink().
//   - Finally emit "closing:done".

// =====================================================================
//  BONUS (only if you finish early)
// =====================================================================
//  - Add a "reset" mode: if the script is run as
//        node classwork-assignment.js reset
//    it should delete the whole "reports" folder using rm() with
//    { recursive: true, force: true } and also delete HISTORY_FILE,
//    then exit. (hint: process.argv)
//  - Wrap all the steps in try/catch and emit an "closing:error" event
//    with the error message if anything fails. Add a listener for it.
// =====================================================================
