import GroupUkerService from "../../services/GroupUker/GroupUkerService.js";

async function getAllGroupUker(req, res) {
  try {
    const data = await GroupUkerService.getAllGroupUker();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Group Uker berhasil didapatkan",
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

async function addGroupUker(req, res) {
  try {
    const data = req.body;
    await GroupUkerService.addGroupUker(data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Group Uker berhasil Ditambahkan",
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
  getAllGroupUker,
  addGroupUker,
};
