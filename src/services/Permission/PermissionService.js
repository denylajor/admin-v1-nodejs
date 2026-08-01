import PermissionModel from "../../models/Permission/PermissionModel.js";

async function getPermissionParentMenu(idJabatan) {
  return await PermissionModel.getPermissionParentMenu(idJabatan);
}

async function getPermissionChildMenu(idmenu) {
  return await PermissionModel.getPermissionChildMenu(idmenu);
}

export default {
  getPermissionParentMenu,
  getPermissionChildMenu,
};
