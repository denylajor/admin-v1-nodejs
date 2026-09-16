import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";
import countRecord from "../../helper/countRecord.js";
import insertBatch from "../../helper/insertBatch.js";
import { getLastQuery } from "../../helper/queryRunner.js";

async function getPermissionParentMenu(idJabatan) {
  const getPermissionParentMenu = await fetchRecord({
    table: "v_permissionuser",
    where: {
      id_jabatan: idJabatan,
      url_menu: "#",
      show_menu: 1,
      perm_view: 1,
    },
    orderBy: "sort_order ASC",
  });

  return getPermissionParentMenu;
}

async function getPermissionChildMenu(idMenu, idJabatan) {
  const getPermissionChildMenu = await fetchRecord({
    table: "v_permissionuser",
    where: {
      id_jabatan: idJabatan,
      parent_id: idMenu,
      show_menu: 1,
      perm_view: 1,
    },
    orderBy: "sort_order ASC",
  });

  return getPermissionChildMenu;
}

async function getAllMenuByUser(idJabatan) {
  return await fetchRecord({
    table: "v_permissionuser",
    where: {
      id_jabatan: idJabatan,
    },
    orderBy: "sort_order ASC",
  });
}

async function PermissionUserSetting(idJabatan) {
  const data = await db.query(
    `select
        b.id_menu,
        b.parent_id,
        b.url_menu,
        a.nama_jabatan,
        b.nama_menu as parentMenu,
        COALESCE(c.perm_view,0) as perm_view,
        COALESCE(c.perm_insert,0) as perm_insert,
        COALESCE(c.perm_update,0) as perm_update,
        COALESCE(c.perm_delete,0) as perm_delete,
        COALESCE(c.perm_approv,0) as perm_approv
      from
        master_jabatan as a
      CROSS JOIN menu as b
      LEFT JOIN role_permission as c ON b.id_menu = c.id_menu AND a.id_jabatan = c.id_jabatan
      WHERE a.id_jabatan = ? AND b.url_menu = '#'
      ORDER BY 
        a.nama_jabatan ASC,
        b.sort_order ASC`,
    [idJabatan],
  );

  return data[0];
}

async function getAllChildMenu(idMenu, idJabatan) {
  const data = await db.query(
    `SELECT
      COALESCE(c.id_menu,0) as id_menu,
      COALESCE(c.parent_id) as parent_id,
      a.nama_jabatan,
      b.nama_menu AS parentMenu,
      c.nama_menu AS childMenu,
      c.url_menu,
      COALESCE(d.perm_view, 0) AS perm_view,
      COALESCE(d.perm_insert, 0) AS perm_insert,
      COALESCE(d.perm_update, 0) AS perm_update,
      COALESCE(d.perm_delete, 0) AS perm_delete,
      COALESCE(d.perm_approv, 0) AS perm_approv
    FROM master_jabatan AS a
    CROSS JOIN menu AS b
	  LEFT JOIN menu AS c ON b.id_menu = c.parent_id 
    LEFT JOIN role_permission AS d ON a.id_jabatan = d.id_jabatan AND c.id_menu = d.id_menu  
      WHERE c.parent_id = ? AND a.id_jabatan = ?
    ORDER BY a.nama_jabatan ASC, b.sort_order ASC`,
    [idMenu, idJabatan],
  );

  return data[0];
}

async function cekPermissionUser(idJabatan, idMenu) {
  return await countRecord("role_permission", {
    id_jabatan: idJabatan,
    id_menu: idMenu,
  });
}

async function updatePermissionUser(idJabatan, idMenu, data, user) {
  return await updateRecord(
    "role_permission",
    {
      perm_view: data.perm_view,
      perm_insert: data.perm_insert,
      perm_update: data.perm_update,
      perm_approv: data.perm_approv,
      perm_delete: data.perm_delete,
      updated_by: user,
    },
    {
      id_menu: idMenu,
      id_jabatan: idJabatan,
    },
  );
}

async function insertPermissionuser(data) {
  return await insertBatch("role_permission", data);
}

export default {
  getAllChildMenu,
  // getAllMenuByUser,
  getPermissionParentMenu,
  getPermissionChildMenu,
  PermissionUserSetting,
  cekPermissionUser,
  updatePermissionUser,
  insertPermissionuser,
};
