import MenuModel from "../models/MenuModel.js";

async function getMenus() {
  return await MenuModel.getAllMenus();
}

export default {
  getMenus,
};
