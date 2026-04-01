import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "79siffrum",
  database: process.env.DB_NAME || "siffrum",
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;
