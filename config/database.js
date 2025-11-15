require('dotenv').config();
const mysql = require('mysql2/promise');

// Pool de connexions MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ecom_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
});

// Test la connexion
pool.getConnection()
  .then((conn) => {
    console.log('✓ Connected to MySQL Database');
    conn.release();
  })
  .catch((err) => {
    console.error('✗ Database connection failed:', err.message);
  });

module.exports = pool;
