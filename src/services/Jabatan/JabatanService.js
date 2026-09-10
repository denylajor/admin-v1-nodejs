import JabatanModel from "../../models/Jabatan/JabatanModel.js";

async function getAllJabatan() {
  return await JabatanModel.getAllJabatan();
}

async function getJabatanById(id) {
  return await JabatanModel.getJabatanById(id);
}

async function addJabatan(data) {
  return await JabatanModel.addJabatan(data);
}

async function updateJabatan(id, data) {
  return await JabatanModel.updateJabatan(id, data);
}

async function deleteJabatan(id) {
  return await JabatanModel.deleteJabatan(id);
}
export default {
  getAllJabatan,
  getJabatanById,
  addJabatan,
  updateJabatan,
  deleteJabatan,
};
