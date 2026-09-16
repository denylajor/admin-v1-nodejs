import db from "../config/database.js";

export default async function insertBatch(table, dataArray, executor = db) {
  if (!Array.isArray(dataArray) || dataArray.length === 0) {
    throw new Error("dataArray harus berupa array dan tidak boleh kosong");
  }

  const fields = Object.keys(dataArray[0]);

  const values = dataArray.map((data) => fields.map((field) => data[field]));

  const placeholders = `(${fields.map(() => "?").join(",")})`;
  const allPlaceholders = dataArray.map(() => placeholders).join(",");

  const sql = `
        INSERT INTO ${table}
        (${fields.join(",")})
        VALUES
        ${allPlaceholders}
    `;

  const flatValues = values.flat();

  const [result] = await executor.query(sql, flatValues);

  return result;
}
