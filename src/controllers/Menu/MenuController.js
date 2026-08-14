import MenuService from "../../services/Menu/MenuService.js";

async function getParentMenu(req, res) {
  try {
    const parentmMenu = await MenuService.getParentMenu();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Menu berhasil didapatkan",
      data: parentmMenu,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
      data: null,
    });
  }
}

async function addMenu(req, res) {
  try {
    const data = req.body;
    const menu = await MenuService.addMenu(data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Menu berhasil ditambahkan",
      data: menu,
    });
  } catch (err) {
    // console.error(err);

    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
      data: null,
    });
  }
}

async function getAllMenu(req, res) {
  try {
    const menu = await MenuService.getAllMenu();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Menu berhasil didapatkan",
      data: menu,
    });
  } catch (err) {
    // console.error(err);

    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
      data: null,
    });
  }
}

async function getMenuById(req, res) {
  try {
    const { id } = req.params;
    const getMenuById = await MenuService.getMenuById(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Menu berhasil didapatkan",
      data: getMenuById,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
      data: null,
    });
  }
}

async function updateMenu(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    const updateMenu = await MenuService.updateMenu(id, data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Menu berhasil diupdate",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function deleteMenu(req, res) {
  try {
    const { id } = req.params;
    const menu = await MenuService.deleteMenu(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Menu berhasil dihapus",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

export default {
  getParentMenu,
  getAllMenu,
  addMenu,
  getMenuById,
  deleteMenu,
  updateMenu,
};
