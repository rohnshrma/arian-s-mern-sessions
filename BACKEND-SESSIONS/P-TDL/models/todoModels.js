// Import the shared PostgreSQL connection pool
import pool from "../config/db.js";

// Fetch every todo from the database
export const getAllTodos = async () => {
  // Run the query; "order by id desc" returns the newest todos first
  const result = await pool.query("SELECT * from todos order by id desc");

  // result.rows is an array of row objects, one per todo
  return result.rows;
};

// Fetch a single todo by its id
export const getTodoById = async (id) => {
  // $1 is a placeholder filled by the first item of the array (prevents SQL injection)
  const result = await pool.query("SELECT * from  todos where id = $1", [id]);
  // Return only the first (and only) matching row, or undefined if none
  return result.rows[0];
};

// Insert a new todo with the given title
export const createTodo = async (title) => {
  // Run the INSERT, passing title safely through the $1 placeholder
  const result = await pool.query(
    // RETURNING * makes PostgreSQL send back the newly inserted row
    "INSERT INTO todos (title) values ($1) RETURNING *",
    // Values that replace the placeholders, in order
    [title],
  );
  // Return the newly created row
  return result.rows[0];
};

// Change the title of an existing todo
export const updateTodo = async (id, title) => {
  // Run the UPDATE; RETURNING * gives back the updated row
  const result = await pool.query(
    "UPDATE todos SET title = $1 where id = $2 RETURNING *",
    // $1 = title, $2 = id
    [title, id],
  );
  // Return the updated row (undefined if no todo had that id)
  return result.rows[0];
};

// Remove a todo by its id
export const deleteTodo = async (id) => {
  // Run the DELETE; RETURNING * gives back the row that was removed
  const result = await pool.query(
    "DELETE FROM todos  where id = $1 RETURNING *",
    // $1 = id
    [id],
  );
  // Return the deleted row (undefined if nothing matched)
  return result.rows[0];
};
