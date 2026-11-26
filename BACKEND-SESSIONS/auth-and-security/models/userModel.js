import pool from "../config/db.js";

export const findUserByEmail = async (email) => {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);

  return result.rows[0];
};

export const findUserById = async (id) => {
  // console.log("id in model", id);
  const result = await pool.query("SELECT *  from users where id = $1", [id]);

  // console.log("found user =>", result);
  return result.rows[0];
};

export const createUser = async (email, password) => {
  const result = await pool.query(
    "INSERT INTO users (email, password) VALUES ($1,$2) RETURNING *",
    [email, password],
  );

  return result.rows[0];
};

export const saveSecret = async (id, secret) => {
  const result = await pool.query(
    "UPDATE users SET secret = $2 WHERE id = $1 RETURNING *",
    [id, secret],
  );
  return result.rows[0];
};

export const findUserByGoogleId = async (google_id) => {
  const result = await pool.query("SELECT * FROM users WHERE google_id = $1", [
    google_id,
  ]);

  return result.rows[0];
};

export const createGoogleUser = async (email, google_id) => {
  const result = await pool.query(
    "INSERT INTO users (email, google_id) VALUES ($1,$2) RETURNING *",
    [email, google_id],
  );
  return result.rows[0];
};

export const linkGoogleId = async (user_id, google_id) => {
  const result = await pool.query(
    "UPDATE users SET google_id = $1 where id = $2 returning *",
    [google_id, user_id],
  );

  return result.rows[0];
};
