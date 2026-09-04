import DivisiModel from "../../models/Divisi/DivisiModel.js";

async function getAllDivisi() {
  return await DivisiModel.getAllDivisi();
}

async function getDivisiById(id) {
  return await DivisiModel.getDivisiById(id);
}

async function createDivisi(data) {
  return await DivisiModel.createDivisi(data);
}

async function updateDivisi(id, data) {
  return await DivisiModel.updateDivisi(id, data);
}

async function deleteDivisi(id) {
  return await DivisiModel.deleteDivisi(id);
}
export default {
  getAllDivisi,
  getDivisiById,
  createDivisi,
  updateDivisi,
  deleteDivisi,
};
