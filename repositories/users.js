const pool = require("../config/db");
const userQueries = require("../queries/users");

const getUserByEmail = async (email) => {
  const result = await pool.query(userQueries.getUserByEmail, [email]);
  return result.rows[0];
};

const createUser = async (name, email, password, role) => {
  const result = await pool.query(userQueries.createUser, [
    name,
    email,
    password,
    role,
  ]);
  return result.rows[0];
};

module.exports = {
  getUserByEmail,
  createUser,
};