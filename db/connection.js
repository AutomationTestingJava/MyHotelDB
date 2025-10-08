const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "rootAka@123",
  database: "MyHoteluserdb",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
