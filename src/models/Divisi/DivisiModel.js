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

export default {
  getAllDivisi,
  getDivisiById,
};
