import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";

async function getAllGroupUker() {
  const data = await fetchRecord({
    table: "master_groupuker",
    orderBy: "id_groupuker ASC",
  });

  return data;
}

async function addGroupUker(data) {
  const addGroupUker = await insertRecord("master_groupuker", {
    nama_groupuker: data.namaGroupUker,
    created_by: data.createdBy,
    created_at: data.createdAt,
  });

  return addGroupUker;
}

async function getGroupUkerbyId(id) {
  const getGroupUkerbyId = await fetchRow({
    table: "master_groupuker",
    where: {
      id_groupuker: id,
    },
  });

  return getGroupUkerbyId;
}

async function updatedGroupUker(id, data) {
  const updatedGroupUker = await updateRecord(
    "master_groupuker",
    {
      nama_groupuker: data.namaGroupUker,
      updated_by: data.updateBy,
    },
    {
      id_groupuker: id,
    },
  );

  return updatedGroupUker;
}

async function deleteGroupUker(id) {
  const deleteGroupUker = await deleteRecord("master_groupuker", {
    id_groupuker: id,
  });
  return deleteGroupUker;
}

export default {
  getAllGroupUker,
  addGroupUker,
  getGroupUkerbyId,
  updatedGroupUker,
  deleteGroupUker,
};
