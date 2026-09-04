import BagianService from "../../services/Bagian/BagianService.js";

async function getAllBagian(req, res) {
  try {
    const data = await BagianService.getAllBagian();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Bagian berhasil didapatkan",
      data: data,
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

async function getBagianById(req, res) {
  try {
    const { id } = req.params;
    const data = await BagianService.getBagianById(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Bagian berhasil didapatkan",
      data: data,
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
async function addBagian(req, res) {
  try {
    const data = req.body;
    await BagianService.addBagian(data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Bagian berhasil ditambahkan",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function updateBagian(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    await BagianService.updateBagian(id, data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Bagian berhasil diperbarui",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function deleteBagian(req, res) {
  try {
    const { id } = req.params;
    await BagianService.deleteBagian(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Bagian berhasil dihapus",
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
  getAllBagian,
  getBagianById,
  addBagian,
  updateBagian,
  deleteBagian,
};
