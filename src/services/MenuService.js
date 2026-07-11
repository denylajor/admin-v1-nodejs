import MenuModel from "../models/MenuModel.js";

async function getParentMenus() {
  return await MenuModel.getParentMenus();
}

async function getAllMenus() {
  return await MenuModel.getAllMenus();
}

export default {
  getParentMenus,
  getAllMenus,
};
