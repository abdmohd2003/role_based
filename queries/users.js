const getUserByEmail = "SELECT * FROM users WHERE email = $1";

const createUser = `
  INSERT INTO users (name, email, password, role)
  VALUES ($1, $2, $3, $4)
  RETURNING id, name, email, role
`;

module.exports = {
  getUserByEmail,
  createUser,
};