import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";

async function getParentMenu() {
  const parentMenu = await fetchRecord({
    table: "v_mastermenu",
    where: {
      url_menu: "#",
    },
    orderBy: "nama_menu ASC",
  });
  return parentMenu;
}

async function getAllMenu() {
  const menu = await fetchRecord({
    table: "v_mastermenu",
    orderBy: "parent_id ASC, sort_order ASC",
  });

  return menu;
}

async function addMenu(data) {
  const addMenu = await insertRecord("menu", {
    nama_menu: data.namaMenu,
    url_menu: data.urlMenu,
    parent_id: data.parentMenu,
    sort_order: data.sortOrder,
    show_menu: data.showMenu,
    created_by: data.createdBy,
    created_at: data.createdAt,
  });

  return addMenu;
}

async function updateMenu(id, data) {
  const updateMenu = await updateRecord(
    "menu",
    {
      nama_menu: data.namaMenu,
      url_menu: data.urlMenu,
      parent_id: data.parentMenu,
      sort_order: data.sortOrder,
      show_menu: data.showMenu,
      updated_by: data.updatedBy,
    },
    {
      id_menu: id,
    },
  );

  return updateMenu;
}

async function getMenuById(id) {
  const getMenuById = await fetchRow({
    table: "v_mastermenu",
    where: {
      id_menu: id,
    },
  });

  return getMenuById;
}

async function deleteMenu(id) {
  const deleteMenu = await deleteRecord("menu", { id_menu: id });
  return deleteMenu;
}

export default {
  getParentMenu,
  getAllMenu,
  addMenu,
  getMenuById,
  deleteMenu,
  updateMenu,
};
