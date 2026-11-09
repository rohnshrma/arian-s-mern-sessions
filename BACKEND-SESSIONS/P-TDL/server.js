// Import the Express framework (the web server library)
import express from "express";
// Load the .env file FIRST: imports run before other code, and db.js reads process.env when it is imported
import "dotenv/config";
// Import morgan, a middleware that logs every incoming HTTP request
import morgan from "morgan";
// Lets HTML forms send PUT/DELETE via ?_method=PUT or ?_method=DELETE
import methodOverride from "method-override";
// Import the router that holds all the /todo routes
import todoRoutes from "./routes/todoRoutes.js";

// Create the Express application instance
const app = express();

// Use the PORT from .env if set, otherwise fall back to 5500
const PORT = process.env.PORT || 5500;

// Log each request (method, URL, status, time) in the concise "dev" format
app.use(morgan("dev"));
// Serve files in the "public" folder (e.g. style.css) directly to the browser
app.use(express.static("public"));
// Read the ?_method= query value and rewrite the request method accordingly
app.use(methodOverride("_method"));
// Parse HTML form submissions (urlencoded bodies) into req.body
app.use(express.urlencoded({ extended: true }));
// Tell Express to render views using the EJS template engine
app.set("view engine", "ejs");

// Send every request starting with /todo to the todo router
app.use("/todo", todoRoutes);

// Start the server on PORT and print a message once it is listening
app.listen(PORT, () => console.log("Server started on port :", PORT));
