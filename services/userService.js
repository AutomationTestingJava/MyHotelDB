const pool = require("../db/connection");

exports.createUser = async ({ name, email, password }) => {
  const [existing] = await pool.execute("SELECT id FROM users WHERE email = ?", [email]);
  if (existing.length > 0) throw new Error("Email already registered");

  await pool.execute("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [name, email, password]);
};

exports.login = async ({ email, password }) => {
  const [rows] = await pool.execute("SELECT * FROM users WHERE email = ? AND password = ?", [email, password]);
  return rows[0] || null;
};

exports.getAllUsers = async () => {
  const [rows] = await pool.execute("SELECT * FROM users");
  return rows;
};

exports.getUserById = async (id) => {
  const [rows] = await pool.execute("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0];
};

exports.updateUser = async (id, { name, email, password }) => {
  await pool.execute("UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?", [name, email, password, id]);
};

exports.deleteUser = async (id) => {
  await pool.execute("DELETE FROM users WHERE id = ?", [id]);
};
