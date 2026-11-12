import pool from "../config/db.js";

export const findUserByEmail = async (email) => {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);

  return result.rows[0];
};

export const findUserById = async (id) => {
  const result = await pool.query("SELECT *  from user where  id = $1", [id]);
  return result.rows[0];
};

export const createUser = async (email, password) => {
  const result = await pool.query(
    "INSERT INTO users (email, password) VALUES ($1,$2) RETURNING *",
    [email, password],
  );

  return result.rows[0];
};
