import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";

async function getAllBagian() {
  const bagian = await fetchRecord({
    table: "v_masterbagian",
    orderBy: "nama_bagian ASC",
  });

  return bagian;
}

async function getBagianById(id) {
  const data = await fetchRow({
    table: "v_masterbagian",
    where: {
      id_bagian: id,
    },
  });
  return data;
}

async function addBagian(data) {
  const addBagian = await insertRecord("master_bagian", {
    id_divisi: data.idDivisi,
    nama_bagian: data.namaBagian,
    created_by: data.createdBy,
    created_at: data.createdAt,
  });

  return addBagian;
}

async function updateBagian(id, data) {
  const updateBagian = await updateRecord(
    "master_bagian",
    {
      id_divisi: data.idDivisi,
      nama_bagian: data.namaBagian,
      updated_by: data.updatedBy,
    },
    {
      id_bagian: id,
    },
  );
  return updateBagian;
}

async function deleteBagian(id) {
  const deleteBagian = await deleteRecord("master_bagian", {
    id_bagian: id,
  });
  return deleteBagian;
}

export default {
  getAllBagian,
  getBagianById,
  addBagian,
  updateBagian,
  deleteBagian,
};
