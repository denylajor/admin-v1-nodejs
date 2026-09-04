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

export default {
  getAllDivisi,
  getDivisiById,
};
