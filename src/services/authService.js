const db = require('../config/db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.login = async ({ username, password }) => {
  const [rows] = await db.query('SELECT * FROM users WHERE username=?', [username]);
  if (!rows.length) throw new Error('User not found');
  const user = rows[0];

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('Invalid password');

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET);
  return { token };
};
