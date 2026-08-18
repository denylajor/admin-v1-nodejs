import UserService from "../../services/User/UserService.js";

async function getAllUser(req, res) {
  try {
    const menu = await UserService.getAllUser();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data user berhasil didapatkan",
      data: menu,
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

async function isActive(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;

    const respose = await UserService.isActive(id, data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data user berhasil diupdate",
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
  getAllUser,
  isActive,
};
