import db from "../config/database.js";

export default async function fetchRow({ table, select = "*", where = {} }) {
  let sql = `SELECT ${select} FROM ${table}`;
  const values = [];

  if (Object.keys(where).length) {
    const conditions = Object.keys(where)
      .map((key) => {
        values.push(where[key]);
        return `${key} = ?`;
      })
      .join(" AND ");

    sql += ` WHERE ${conditions}`;
  }

  sql += " LIMIT 1";

  const [rows] = await db.query(sql, values);

  return rows[0] || null;
}
