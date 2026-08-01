import mysql from "mysql2/promise";
import env from "./env.js";

const pool = mysql.createPool({
  host: env.database.host,
  port: env.database.port,
  user: env.database.user,
  password: env.database.password,
  database: env.database.database,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function connectDatabase() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Database Connected");
    connection.release();
  } catch (err) {
    console.error("❌ Database Connection Failed");
    console.error(err.message);
    process.exit(1);
  }
}

export default pool;
