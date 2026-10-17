console.log(typeof window);
console.log(typeof global);
console.log(`File path: ${__filename}.`);
console.log(`File directory: ${__dirname}.`);

// no window object in Node.
// global object instead.
// File path and directory match folder structure as expected.
