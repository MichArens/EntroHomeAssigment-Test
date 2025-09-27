const getUserById = (id) => {
  return `SELECT * FROM users WHERE id = ${id}`;
};

const createUser = (username, email) => {
  return `INSERT INTO users (username, email) VALUES ('${username}', '${email}')`;
};

const deleteUser = (id) => {
  return `DELETE FROM users WHERE id = ${id}`;
};

const getFilesByUserId = (userId) => {
  return `SELECT * FROM files WHERE user_id = ${userId}`;
};

module.exports = {
  getUserById,
  createUser,
  deleteUser,
  getFilesByUserId
};

