import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";

async function getUnitKerja() {
  const getUnitKerja = await fetchRecord({
    table: "master_unitkerja",
    orderBy: "nama_unitkerja ASC",
  });

  return getUnitKerja;
}

async function UnitKerjaById(id) {
  const UnitKerjaById = await fetchRow({
    table: "master_unitkerja",
    where: {
      id_unitkerja: id,
    },
  });

  return UnitKerjaById;
}

async function AddUnitKerja(data) {
  const AddUnitKerja = await insertRecord("master_unitkerja", {
    nama_unitkerja: data.namaUker,
    group_unitkerja: data.groupUker,
    kode_unitkerja: data.kodeUker,
    created_by: data.createdBy,
    created_at: data.createdAt,
  });

  return AddUnitKerja;
}

async function EditUnitKerja(id, data) {
  const EditUnitKerja = await updateRecord(
    "master_unitkerja",
    {
      nama_unitkerja: data.namaUker,
      group_unitkerja: data.groupUker,
      kode_unitkerja: data.kodeUker,
      updated_by: data.updatedBy,
    },
    {
      id_unitkerja: id,
    },
  );

  return EditUnitKerja;
}

async function DeleteUnitKerja(id) {
  const DeleteUnitKerja = await deleteRecord("master_unitkerja", {
    id_unitkerja: id,
  });

  return DeleteUnitKerja;
}

export default {
  getUnitKerja,
  AddUnitKerja,
  EditUnitKerja,
  DeleteUnitKerja,
  UnitKerjaById,
};
