import db from "../config/database.js";

export default async function countRecord(table, where = {}) {
  let sql = `SELECT COUNT(*) AS total FROM ${table}`;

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

  const [rows] = await db.query(sql, values);

  return rows[0].total;
}
