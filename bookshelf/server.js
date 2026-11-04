import express from "express";

const PORT = 5500;

const app = express();

app.use((req, res, next) => {
    const now = new Date();
    console.log(
        `[${now.getHours().toString().padStart(2, `0`)}:${now.getMinutes().toString().padStart(2, `0`)}:${now.getSeconds().toString().padStart(2, `0`)}]`,
        req.method,
        req.url,
    );
    next();
});

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}.`);
});
