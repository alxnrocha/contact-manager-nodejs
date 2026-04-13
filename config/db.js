require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'contact_manager',
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function testConnection() {
    let connection;
    try {
        connection = await pool.getConnection();
        console.log("MySQL connected successfully!");
    } catch (error) {
        console.log("MySQL connection error: " + error.message);
    } finally {
        if (connection) connection.release();
    }
}

testConnection();

module.exports = pool;
