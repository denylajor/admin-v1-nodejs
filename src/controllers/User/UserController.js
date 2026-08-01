import UserService from "../../services/User/UserService.js";

async function getAllUser(req, res) {
  try {
    const menu = await UserService.getAllUser();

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

export default {
  getAllUser,
};
