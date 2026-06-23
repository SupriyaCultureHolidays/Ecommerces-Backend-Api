import pool from "../../config/db.js";

export const findUserByEmail = async (email) => {
  const [rows] = await pool.query("SELECT id, is_email_verified FROM users WHERE email = ?", [email]);
  return rows[0] ?? null;
};

export const getRoleIdByName = async (roleName) => {
  const [rows] = await pool.query("SELECT id FROM roles WHERE name = ?", [roleName]);
  return rows[0]?.id ?? null;
};

export const updateUnverifiedUser = async ({ name, email, phone, passwordHash, profilePicture }) => {
  await pool.query(
    `UPDATE users SET name = ?, phone = ?, password_hash = ?, profile_picture = ? WHERE email = ?`,
    [name, phone ?? null, passwordHash, profilePicture ?? null, email]
  );
};

export const markEmailVerified = async (email) => {
  await pool.query("UPDATE users SET is_email_verified = 1 WHERE email = ?", [email]);
};

export const insertUser = async ({ roleId, name, email, phone, passwordHash, profilePicture }) => {
  const [result] = await pool.query(
    `INSERT INTO users (role_id, name, email, phone, password_hash, profile_picture)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [roleId, name, email, phone ?? null, passwordHash, profilePicture ?? null]
  );
  return result.insertId;
};
