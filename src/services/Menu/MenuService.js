import MenuModel from "../../models/Menu/MenuModel.js";

async function getParentMenu() {
  return await MenuModel.getParentMenu();
}

async function getAllMenu() {
  return await MenuModel.getAllMenu();
}

async function addMenu(data) {
  return await MenuModel.addMenu(data);
}

async function getMenuById(id) {
  return await MenuModel.getMenuById(id);
}
async function updateMenu(id,data) {
  return await MenuModel.updateMenu(id,data);
}

async function deleteMenu(id) {
  return await MenuModel.deleteMenu(id);
}

export default {
  getParentMenu,
  getAllMenu,
  addMenu,
  getMenuById,
  deleteMenu,
  updateMenu
};
