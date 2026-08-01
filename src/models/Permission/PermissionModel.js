import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";

async function getPermissionParentMenu(idJabatan) {
  const getPermissionParentMenu = await fetchRecord({
    table: "v_PermissionUser",
    where: {
      id_jabatan: idJabatan,
      url_menu: "#",
      show_menu: 1,
    },
    orderBy: "sort_order ASC",
  });

  return getPermissionParentMenu;
}

async function getPermissionChildMenu(idMenu) {
  const getPermissionChildMenu = await fetchRecord({
    table: "v_PermissionUser",
    where: {
      parent_id: idMenu,
      show_menu: 1,
    },
    orderBy: "sort_order ASC",
  });

  return getPermissionChildMenu;
}

export default {
  getPermissionParentMenu,
  getPermissionChildMenu,
};
