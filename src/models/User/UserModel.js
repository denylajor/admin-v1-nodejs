import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";

async function login(username) {
  const Auth = fetchRow({
    table: "v_MasterUser",
    where: {
      username: username,
      is_active: 1,
    },
  });

  return Auth;
}

async function getAllUser() {
  const menu = await fetchRecord({
    table: "v_MasterUser",
    select:
      "id_user,nama_lengkap,username,pn,nama_divisi,nama_bagian,nama_jabatan,nama_unitkerja,group_unitkerja,kode_unitkerja,is_active",
    orderBy: "pn ASC",
  });

  return menu;
}

export default {
  login,
  getAllUser,
};
