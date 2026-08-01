import db from "../config/database.js";

export default async function updateRecord(table, data, where) {
  const set = [];
  const values = [];

  Object.keys(data).forEach((key) => {
    set.push(`${key} = ?`);
    values.push(data[key]);
  });

  const conditions = [];

  Object.keys(where).forEach((key) => {
    conditions.push(`${key} = ?`);
    values.push(where[key]);
  });

  const sql = `
        UPDATE ${table}
        SET ${set.join(", ")}
        WHERE ${conditions.join(" AND ")}
    `;

  const [result] = await db.query(sql, values);

  return result;
}
