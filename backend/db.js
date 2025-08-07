const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: 'root',
  database: 'Research_tracker', 
});



db.getConnection((err) => {
  if (err) {
    console.error('Error in connecting database:', err);
    return;
  }
  console.log('Database connected successfully');
});



module.exports = db;
