import UserModel from "../../models/User/UserModel.js";

async function getAllUser() {
  return await UserModel.getAllUser();
}

export default {
  getAllUser,
};
