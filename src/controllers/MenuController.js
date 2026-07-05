import MenuService from "../services/MenuService.js";

async function index(req, res) {
  try {
    const users = await MenuService.getMenus();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data user berhasil diambil",
      data: users,
    });
  } catch (err) {
    // console.error(err);

    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error" + err.message,
    });
  }
}

export default {
  index,
};
