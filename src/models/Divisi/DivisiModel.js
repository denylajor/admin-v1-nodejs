import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";

async function getAllDivisi() {
  const data = await fetchRecord({
    table: "master_divisi",
    orderBy: "nama_divisi ASC",
  });

  return data;
}

async function getDivisiById(id) {
  const getDivisiById = await fetchRow({
    table: "master_divisi",
    where: {
      id_divisi: id,
    },
  });

  return getDivisiById;
}

async function createDivisi(data) {
  const createDivisi = await insertRecord("master_divisi", {
    nama_divisi: data.namaDivisi,
    kode_divisi: data.kodeDivisi,
    created_by: data.createdBy,
    created_at: data.createdAt,
  });

  return createDivisi;
}

async function updateDivisi(id, data) {
  const updateDivisi = await updateRecord(
    "master_divisi",
    {
      nama_divisi: data.namaDivisi,
      kode_divisi: data.kodeDivisi,
      updated_by: data.updatedBy,
    },
    {
      id_divisi: id,
    },
  );

  return updateDivisi;
}

async function deleteDivisi(id) {
  const deleteDivisi = await deleteRecord("master_divisi", {
    id_divisi: id,
  });
  return deleteDivisi;
}

export default {
  getAllDivisi,
  getDivisiById,
  createDivisi,
  updateDivisi,
  deleteDivisi,
};
