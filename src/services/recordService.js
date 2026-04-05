const db = require('../config/db');

exports.createRecord = async (data) => {
  const { title, amount, type } = data;
  await db.query('INSERT INTO records (title, amount, type) VALUES (?, ?, ?)', [title, amount, type]);
  return { message: 'Record created' };
};

exports.getAllRecords = async () => {
  const [rows] = await db.query('SELECT * FROM records');
  return rows;
};
