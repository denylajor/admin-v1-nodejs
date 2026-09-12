import UserModel from "../../models/User/UserModel.js";

async function getAllUser() {
  return await UserModel.getAllUser();
}

async function getMasterUserById(id) {
  return await UserModel.getMasterUserById(id);
}

async function updateMasterUser(id, data) {
  return await UserModel.updateMasterUser(id, data);
}

async function isActive(id, data) {
  return await UserModel.isActive(id, data);
}

export default {
  getAllUser,
  getMasterUserById,
  updateMasterUser,
  isActive,
};
