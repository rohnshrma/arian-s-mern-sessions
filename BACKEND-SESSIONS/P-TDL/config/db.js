// Import Pool from the pg package; a Pool manages reusable PostgreSQL connections
import { Pool } from "pg";

// Create a connection pool using credentials stored in environment variables
const pool = new Pool({
  // Database username
  user: process.env.DB_USER,
  // Database server address (e.g. localhost)
  host: process.env.DB_HOST,
  // Name of the database to connect to
  database: process.env.DB_NAME,
  // Password for the database user
  password: process.env.DB_PASSWORD,
  // Port PostgreSQL listens on (usually 5432)
  port: process.env.DB_PORT,
});

// Export the pool so other files (the model) can run queries with it
export default pool;
