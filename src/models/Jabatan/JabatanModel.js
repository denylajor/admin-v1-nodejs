import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";

async function getAllJabatan() {
  const jabatan = await fetchRecord({
    table: "v_masterjabatan",
    orderBy: "nama_jabatan ASC",
  });

  return jabatan;
}

async function getJabatanById(id) {
  const data = await fetchRow({
    table: "v_masterjabatan",
    where: {
      id_jabatan: id,
    },
  });
  return data;
}

async function addJabatan(data) {
  const addJabatan = await insertRecord("master_jabatan", {
    id_divisi: data.idDivisi,
    id_bagian: data.idBagian,
    nama_jabatan: data.namaJabatan,
    created_by: data.createdBy,
    created_at: data.createdAt,
  });
  return addJabatan;
}

async function updateJabatan(id, data) {
  const updateJabatan = await updateRecord(
    "master_jabatan",
    {
      id_divisi: data.idDivisi,
      id_bagian: data.idBagian,
      nama_jabatan: data.namaJabatan,
      updated_by: data.updatedBy,
    },
    {
      id_jabatan: id,
    },
  );
  return updateJabatan;
}

async function deleteJabatan(id) {
  const deleteJabatan = await deleteRecord("master_jabatan", {
    id_jabatan: id,
  });
  return deleteJabatan;
}

export default {
  getAllJabatan,
  getJabatanById,
  addJabatan,
  updateJabatan,
  deleteJabatan,
};
