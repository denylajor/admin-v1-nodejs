import db from "../config/database.js";
async function getAllMenus() {
  const [rows] = await db.query("SELECT * FROM menu ORDER BY id_menu DESC");

  return rows;
}

export default {
  getAllMenus,
};
