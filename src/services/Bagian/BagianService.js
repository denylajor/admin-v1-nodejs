import BagianModel from "../../models/Bagian/BagianModel.js";

async function getAllBagian() {
  return await BagianModel.getAllBagian();
}

async function getBagianById(id) {
  return await BagianModel.getBagianById(id);
}

async function addBagian(data) {
  return await BagianModel.addBagian(data);
}

async function updateBagian(id, data) {
  return await BagianModel.updateBagian(id, data);
}

async function deleteBagian(id) {
  return await BagianModel.deleteBagian(id);
}

export default {
  getAllBagian,
  getBagianById,
  addBagian,
  updateBagian,
  deleteBagian,
};
