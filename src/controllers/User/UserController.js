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

async function getMasterUserById(req, res) {
  try {
    const { id } = req.params;
    const menu = await UserService.getMasterUserById(id);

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

async function addMasterUser(req, res) {
  try {
    const data = req.body;
    await UserService.addMasterUser(data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data user berhasil di ditambahkan",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function updateMasterUser(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;

    await UserService.updateMasterUser(id, data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data user berhasil di update",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function cekUsername(req, res) {
  try {
    const { username } = req.params;
    const cekUsername = await UserService.cekUsername(username);

    if (cekUsername) {
      return res.status(200).json({
        success: false,
        responseCode: 200,
        responseMessage: "Username sudah ada, tidak bisa duplicate",
      });
    }

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Username tersedia",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function isActive(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;

    await UserService.isActive(id, data);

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

async function deleteUser(req, res) {
  try {
    const { id } = req.params;
    await UserService.deleteUser(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data user berhasil dihapus",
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
  getMasterUserById,
  addMasterUser,
  updateMasterUser,
  cekUsername,
  deleteUser,
  isActive,
};
