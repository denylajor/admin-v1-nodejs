import db from "../config/database.js";

export default async function insertRecord(table, data, executor = db) {
  const fields = Object.keys(data);
  const values = Object.values(data);

  const placeholders = fields.map(() => "?").join(",");

  const sql = `
        INSERT INTO ${table}
        (${fields.join(",")})
        VALUES
        (${placeholders})
    `;

  const [result] = await executor.query(sql, values);

  return result;
}
