import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";

async function getAllMenuByUser(idJabatan) {
  return await fetchRecord({
    table: "v_permissionuser",
    where: {
      id_jabatan: idJabatan,
    },
    orderBy: "sort_order ASC",
  });
}

async function getPermissionParentMenu(idJabatan) {
  const getPermissionParentMenu = await fetchRecord({
    table: "v_permissionuser",
    where: {
      id_jabatan: idJabatan,
      url_menu: "#",
      show_menu: 1,
    },
    orderBy: "sort_order ASC",
  });

  return getPermissionParentMenu;
}

async function PermissionUserSetting() {
  return await fetchRecord({
    table: "v_permissionuser",
    where: {
      url_menu: "#",
      show_menu: 1,
    },
    orderBy: "sort_order ASC",
  });
}

async function getPermissionChildMenu(idMenu) {
  const getPermissionChildMenu = await fetchRecord({
    table: "v_permissionuser",
    where: {
      parent_id: idMenu,
      show_menu: 1,
    },
    orderBy: "sort_order ASC",
  });

  return getPermissionChildMenu;
}

export default {
  getAllMenuByUser,
  getPermissionParentMenu,
  getPermissionChildMenu,
  PermissionUserSetting,
};
