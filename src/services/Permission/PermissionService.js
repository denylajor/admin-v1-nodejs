import PermissionModel from "../../models/Permission/PermissionModel.js";

async function getAllMenuByUser(idJabatan) {
  return await PermissionModel.getAllMenuByUser(idJabatan);
}

async function getPermissionParentMenu(idJabatan) {
  return await PermissionModel.getPermissionParentMenu(idJabatan);
}

async function getPermissionChildMenu(idmenu, idJabatan) {
  return await PermissionModel.getPermissionChildMenu(idmenu, idJabatan);
}

async function getAllChildMenu(idMenu, idJabatan) {
  return await PermissionModel.getAllChildMenu(idMenu, idJabatan);
}

async function PermissionUserSetting(idJabatan) {
  return await PermissionModel.PermissionUserSetting(idJabatan);
}

async function cekPermissionUser(idJabatan, idMenu) {
  return await PermissionModel.cekPermissionUser(idJabatan, idMenu);
}

async function insertPermissionuser(data) {
  return await PermissionModel.insertPermissionuser(data);
}

async function updatePermissionUser(idJabatan, idMenu, data, user) {
  return await PermissionModel.updatePermissionUser(
    idJabatan,
    idMenu,
    data,
    user,
  );
}

export default {
  getAllMenuByUser,
  getPermissionParentMenu,
  getPermissionChildMenu,
  getAllChildMenu,
  PermissionUserSetting,
  cekPermissionUser,
  insertPermissionuser,
  updatePermissionUser,
};
