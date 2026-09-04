import DivisiModel from "../../models/Divisi/DivisiModel.js";

async function getAllDivisi() {
  return await DivisiModel.getAllDivisi();
}

async function getDivisiById(id) {
  return await DivisiModel.getDivisiById(id);
}

export default {
  getAllDivisi,
  getDivisiById,
};
