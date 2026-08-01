import db from "../config/database.js";

export default async function fetchRecord({
  table,
  select = "*",
  where = {},
  orderBy = "",
  groupBy = "",
  limit = null,
}) {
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

  if (groupBy) {
    sql += ` GROUP BY ${groupBy}`;
  }

  if (orderBy) {
    sql += ` ORDER BY ${orderBy}`;
  }

  if (limit) {
    sql += ` LIMIT ${limit}`;
  }

  const [rows] = await db.query(sql, values);

  return rows;
}
