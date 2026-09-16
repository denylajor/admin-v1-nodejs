import mysql from "mysql2";
import db from "../config/database.js";

let lastQuery = null;

export async function runQuery(sql, values = []) {
  lastQuery = {
    sql,
    values,
    formatted: mysql.format(sql, values),
    timestamp: new Date(),
  };

  try {
    const [rows] = await db.query(sql, values);
    return rows;
  } catch (err) {
    lastQuery.error = err.message;
    throw err;
  }
}

export function getLastQuery() {
  return lastQuery;
}
