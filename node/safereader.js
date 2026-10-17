const fs = require(`fs`);

const file = `secret.txt`;

if (fs.existsSync(file)) {
    console.log(fs.readFileSync(file, `utf-8`));
} else {
    fs.writeFileSync(file, `Created with Node.`);
    console.log(`File not found; created with Node.`);
}

// File did not exist initially, but did on subsequent run. Hence, output changed.
