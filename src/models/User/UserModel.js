import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";

async function login(username) {
  const Auth = fetchRow({
    table: "v_masteruser",
    where: {
      username: username,
      is_active: 1,
    },
  });

  return Auth;
}

async function getMasterUserById(id) {
  return await fetchRow({
    table: "v_masteruser",
    select:
      "id_user,id_jabatan,id_unitkerja,nama_lengkap,username,pn,no_telp,email,jenis_kelamin,alamat,nama_divisi,nama_bagian,nama_jabatan,nama_unitkerja,nama_groupuker",
    where: {
      id_user: id,
    },
  });
}

async function getAllUser() {
  const menu = await fetchRecord({
    table: "v_masteruser",
    select:
      "id_user,nama_lengkap,username,pn,nama_divisi,nama_bagian,nama_jabatan,nama_unitkerja,nama_groupuker,kode_unitkerja,is_active",
    orderBy: "pn ASC",
  });

  return menu;
}

async function updateMasterUser(id, data) {
  return data;

  // const updateMasterUser = await updateRecord(
  //   "user",
  //   {
  //     id_jabatan: data.idDivisi,
  //     nama_bagian: data.namaBagian,
  //     updated_by: data.updatedBy,
  //   },
  //   {
  //     id_bagian: id,
  //   },
  // );
  // return updateMasterUser;
}

async function isActive(id, data) {
  const response = await updateRecord(
    "user",
    {
      is_active: data.flag == 0 ? 1 : 0,
      updated_by: data.updatedBy,
    },
    {
      id_user: id,
    },
  );
  return response;
}

export default {
  login,
  getAllUser,
  getMasterUserById,
  updateMasterUser,
  isActive,
};
