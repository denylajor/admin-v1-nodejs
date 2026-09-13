import UserModel from "../../models/User/UserModel.js";

async function getAllUser() {
  return await UserModel.getAllUser();
}

async function getMasterUserById(id) {
  return await UserModel.getMasterUserById(id);
}

async function addMasterUser(data) {
  return await UserModel.addMasterUser(data);
}

async function updateMasterUser(id, data) {
  return await UserModel.updateMasterUser(id, data);
}

async function cekUsername(username) {
  return await UserModel.cekUsername(username);
}

async function deleteUser(id) {
  return await UserModel.deleteUser(id);
}

async function isActive(id, data) {
  return await UserModel.isActive(id, data);
}

export default {
  getAllUser,
  getMasterUserById,
  addMasterUser,
  updateMasterUser,
  cekUsername,
  deleteUser,
  isActive,
};
