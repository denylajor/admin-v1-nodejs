import PermissionModel from "../../models/Permission/PermissionModel.js";

async function getAllMenuByUser(idJabatan) {
  return await PermissionModel.getAllMenuByUser(idJabatan);
}

async function getPermissionParentMenu(idJabatan) {
  return await PermissionModel.getPermissionParentMenu(idJabatan);
}

async function getPermissionChildMenu(idmenu) {
  return await PermissionModel.getPermissionChildMenu(idmenu);
}

async function PermissionUserSetting() {
  return await PermissionModel.PermissionUserSetting();
}

export default {
  getAllMenuByUser,
  getPermissionParentMenu,
  getPermissionChildMenu,
  PermissionUserSetting,
};
