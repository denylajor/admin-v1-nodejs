import UnitKerjaModel from "../../models/UnitKerja/UnitKerjaModel.js";

async function getUnitKerja() {
  return await UnitKerjaModel.getUnitKerja();
}

async function UnitKerjaById(id) {
  return await UnitKerjaModel.UnitKerjaById(id);
}

async function AddUnitKerja(data) {
  return await UnitKerjaModel.AddUnitKerja(data);
}

async function EditUnitKerja(id, data) {
  return await UnitKerjaModel.EditUnitKerja(id, data);
}

async function DeleteUnitKerja(id) {
  return await UnitKerjaModel.DeleteUnitKerja(id);
}

export default {
  getUnitKerja,
  AddUnitKerja,
  EditUnitKerja,
  DeleteUnitKerja,
  UnitKerjaById,
};
