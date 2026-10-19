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
    createWriteStream,
    write, //  writes a file piece by piece (the "bucket")
} from "node:fs";

import path from "node:path"; // path.join() builds paths safely, path.extname() gives ".csv", ".gz" etc.

import { EventEmitter } from "node:events"; // .on() listen every time, .once() listen only first time, .emit() fire an event

import { pipeline } from "node:stream/promises"; // connects streams (read -> transform -> write) and waits until done

import { createGzip } from "node:zlib"; // a transform stream that compresses data (the "filter")

import { createInterface } from "node:readline"; // turns a read stream into lines you can loop with "for await"

const SOURCE_CSV = "students.csv";
const HISTORY_FILE = "closing-history.json";
const MONTH = "october";
const YEAR = "2026";
const REPORT_DIR = path.join("reports", YEAR, MONTH);

// Step 1

const office = new EventEmitter();

office.on(`closing:start`, (month, year) =>
    console.log(`Month-end closing started for ${month} ${year}`),
);

office.on(`closing:counted`, (count) => console.log(count));

office.on(`closing:archived`, (gzName) => console.log(gzName));

office.on(`closing:done`, () =>
    console.log(`Closing finished; director notified.`),
);

office.once(`closing:start`, () => `Accounts team informed (only once).`);

office.emit(`closing:start`);

// Step 2

if (!existsSync(SOURCE_CSV)) process.exit(1);

try {
    await access(SOURCE_CSV);
    console.log(`Found file.`);
} catch (err) {
    console.log(`Missing file. Error: ${err}`);
    process.exit(1);
}

// Step 3

const info = await stat(SOURCE_CSV);

console.log(info.size, "bytes");
console.log(`Is file: ${info.isFile()}.`);
console.log("Last Changed: ", info.mtime);

// Step 4

await mkdir(REPORT_DIR, { recursive: true });

// Step 5

await pipeline(
    createReadStream(SOURCE_CSV),
    createGzip(),
    createWriteStream(`${SOURCE_CSV}.gz`),
);

const lines = createInterface({
    input: createReadStream(SOURCE_CSV),
    crlfDelay: Infinity,
});

let courseBreakdown = [];
let totalStudents = 0;
let totalFees = 0;

for await (const line of lines.slice(1)) {
    const [, course, fee] = line.split(`,`); // await needed?

    const index = courseBreakdown.findIndex((obj) => obj.courseName === course);
    if (index === -1) {
        courseBreakdown.push({
            courseName: course,
            numStudents: 1,
            feesCollected: +fee,
        });
    } else {
        courseBreakdown[index].numStudents += 1;
        courseBreakdown[index].feesCollected += +fee;
    }

    totalStudents += 1;
    totalFees += fee;
}

office.emit(`closing: counted`, courseBreakdown);

// Step 6

async function buildReport() {
    let rpt = ``;
    rpt += `MONTH-END REPORT: ${MONTH[0].toUpperCase()}${MONTH.slice(1)} ${YEAR}`;
    rpt += `\nTotal Students: ${totalStudents}`;

    courseBreakdown.forEach((courseObj) => {
        rpt += `\n${courseObj.courseName}: ${courseObj.numStudents} students | $${courseObj.feesCollected.toFixed(2)}`;
    });

    rpt += `\nTotal Revenue: ${totalFees}`;
    rpt += `\nGenerated At: ${new Date()}`;

    const dest = path.join(REPORT_DIR, `report.txt`);
    await writeFile(dest, rpt);
}

await buildReport();

// Step 7

async function jsonSummarize() {
    const summary = {
        month: MONTH,
        year: YEAR,
        totalStudents,
        totalFees,
        ...courseBreakdown,
        generatedAt: new Date(),
    };

    const dest = path.join(REPORT_DIR, `summary.json`);

    await writeFile(dest, JSON.stringify(summary, null, 2));

    return summary;
}

const summary = await jsonSummarize();

// Step 8

async function loadHistory() {
    try {
        const history = await readFile(HISTORY_FILE, `utf-8`);
        return JSON.parse(history);
    } catch (err) {
        if (err.code === `ENOENT`) return [];
    }
}

async function saveHistory(history) {
    await writeFile(HISTORY_FILE, JSON.stringify(history, null, 2));
}

const history = await loadHistory();

history.push(summary);

await saveHistory(history);

console.log(`Recorded ${history.length} closings so far.`);

// Step 9
