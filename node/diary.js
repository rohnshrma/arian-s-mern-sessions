const fs = require(`fs`);

const file = `diary.txt`;

if (fs.existsSync(file)) {
    fs.appendFileSync(file, `\nProgram ran: ${new Date().toLocaleString()}.`);
} else {
    fs.writeFileSync(file, `Program ran: ${new Date().toLocaleString()}.`);
}
