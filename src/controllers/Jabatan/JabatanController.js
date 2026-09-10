import JabatanService from "../../services/Jabatan/JabatanService.js";

async function getAllJabatan(req, res) {
  try {
    const data = await JabatanService.getAllJabatan();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Jabatan berhasil didapatkan",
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

async function getJabatanById(req, res) {
  try {
    const { id } = req.params;
    const data = await JabatanService.getJabatanById(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Jabatan berhasil didapatkan",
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

async function addJabatan(req, res) {
  try {
    const data = req.body;
    await JabatanService.addJabatan(data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Jabatan berhasil ditambahkan",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function updateJabatan(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    await JabatanService.updateJabatan(id, data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Jabatan berhasil diperbarui",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function deleteJabatan(req, res) {
  try {
    const { id } = req.params;
    await JabatanService.deleteJabatan(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Jabatan berhasil dihapus",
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
  getAllJabatan,
  getJabatanById,
  addJabatan,
  updateJabatan,
  deleteJabatan,
};
