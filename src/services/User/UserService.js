import UserModel from "../../models/User/UserModel.js";

async function getAllUser() {
  return await UserModel.getAllUser();
}

async function isActive(id, data) {
  return await UserModel.isActive(id, data);
}

export default {
  getAllUser,
  isActive,
};
