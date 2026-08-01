import db from "../config/database.js";

export default async function insertRecord(table, data) {
  const fields = Object.keys(data);
  const values = Object.values(data);

  const placeholders = fields.map(() => "?").join(",");

  const sql = `
        INSERT INTO ${table}
        (${fields.join(",")})
        VALUES
        (${placeholders})
    `;

  const [result] = await db.query(sql, values);

  return result;
}
