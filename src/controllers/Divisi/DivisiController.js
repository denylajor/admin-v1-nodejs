import DivisiService from "../../services/Divisi/DivisiService.js";

async function getAllDivisi(req, res) {
  try {
    const data = await DivisiService.getAllDivisi();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Divisi berhasil didapatkan",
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

async function getDivisiById(req, res) {
  try {
    const { id } = req.params;
    const data = await DivisiService.getDivisiById(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Divisi berhasil didapatkan",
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

async function createDivisi(req, res) {
  try {
    const data = req.body;
    await DivisiService.createDivisi(data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Divisi berhasil ditambahkan",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function updateDivisi(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    await DivisiService.updateDivisi(id, data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Divisi berhasil diubah",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function deleteDivisi(req, res) {
  try {
    const { id } = req.params;
    await DivisiService.deleteDivisi(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Divisi berhasil didelete",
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
  getAllDivisi,
  getDivisiById,
  createDivisi,
  updateDivisi,
  deleteDivisi,
};
