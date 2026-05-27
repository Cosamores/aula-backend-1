/**
 * Database: db.js
 *
 * Cria a conexão com MySQL e garante que a tabela da lista exista.
 */

import "dotenv/config";
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "name_list_db",
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const initializeDatabase = async () => {
  const connection = await pool.getConnection();

  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS names (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const [rows] = await connection.query("SELECT COUNT(*) AS total FROM names");
    const total = rows[0]?.total || 0;

    if (total === 0) {
      await connection.query(
        "INSERT INTO names (name) VALUES (?), (?), (?)",
        ["Ana", "Beto", "Carlos"]
      );
    }
  } finally {
    connection.release();
  }
};

export const query = (sql, params = []) => pool.query(sql, params);