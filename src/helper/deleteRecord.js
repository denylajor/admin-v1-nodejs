import db from "../config/database.js";

export default async function deleteRecord(table, where, executor = db) {
  const values = [];

  const conditions = Object.keys(where)
    .map((key) => {
      values.push(where[key]);
      return `${key} = ?`;
    })
    .join(" AND ");

  const sql = `
        DELETE FROM ${table}
        WHERE ${conditions}
    `;

  const [result] = await executor.query(sql, values);

  return result;
}
