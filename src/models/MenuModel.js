import db from "../config/database.js";
async function getParentMenus() {
  const [rows] = await db.query(
    "SELECT * FROM menu WHERE url_menu = '#' AND show_menu = 1 ORDER BY sort_order ASC",
  );

  return rows;
}

async function getAllMenus() {
  const [rows] = await db.query("SELECT * FROM menu ORDER BY nama_menu ASC");

  return rows;
}

export default {
  getParentMenus,
  getAllMenus,
};
