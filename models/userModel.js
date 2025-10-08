const db = require('../db/connection');

exports.createUser = (name, email, password, callback) => {
  const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
  db.query(sql, [name, email, password], (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

exports.findUserByEmailAndPassword = (email, password, callback) => {
  const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';
  db.query(sql, [email, password], (err, results) => {
    if (err) return callback(err);
    callback(null, results[0]);
  });
};

exports.checkEmailExists = (email, callback) => {
  const sql = 'SELECT id FROM users WHERE email = ?';
  db.query(sql, [email], (err, results) => {
    if (err) return callback(err);
    callback(null, results.length > 0);
  });
};

exports.getAll = (callback) => {
  db.query('SELECT id, name, email FROM users', (err, results) => {
    if (err) return callback(err);
    callback(null, results);
  });
};

exports.getById = (id, callback) => {
  db.query('SELECT id, name, email FROM users WHERE id = ?', [id], (err, results) => {
    if (err) return callback(err);
    callback(null, results[0]);
  });
};

exports.update = (id, name, email, callback) => {
  db.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id], (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

exports.remove = (id, callback) => {
  db.query('DELETE FROM users WHERE id = ?', [id], (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};
