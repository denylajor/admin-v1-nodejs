import MenuService from "../services/MenuService.js";

async function getParentMenus(req, res) {
  try {
    const parentmMenu = await MenuService.getParentMenus();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data user berhasil diambil",
      data: parentmMenu,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error" + err.message,
      data: null,
    });
  }
}

async function getAllMenus(req, res) {
  try {
    const menu = await MenuService.getAllMenus();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data user berhasil diambil",
      data: menu,
    });
  } catch (err) {
    // console.error(err);

    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error" + err.message,
      data: null,
    });
  }
}

export default {
  getParentMenus,
  getAllMenus,
};
