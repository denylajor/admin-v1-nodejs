import UnitKerjaService from "../../services/UnitKerja/UnitKerjaService.js";

async function getUnitKerja(req, res) {
  try {
    const getUnitKerja = await UnitKerjaService.getUnitKerja();

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Unit Kerja Berhasil Didapatkan",
      data: getUnitKerja,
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

async function UnitKerjaById(req, res) {
  try {
    const { id } = req.params;
    const UnitKerjaById = await UnitKerjaService.UnitKerjaById(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Unit Kerja Berhasil Didapatkan",
      data: UnitKerjaById,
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

async function AddUnitKerja(req, res) {
  try {
    const data = req.body;
    const AddUnitKerja = await UnitKerjaService.AddUnitKerja(data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Unit Kerja Berhasil Didapatkan",
      data: AddUnitKerja,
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

async function EditUnitKerja(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    const EditUnitKerja = await UnitKerjaService.EditUnitKerja(id, data);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Unit Kerja Berhasil Di Update",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

async function DeleteUnitKerja(req, res) {
  try {
    const { id } = req.params;
    const DeleteUnitKerja = await UnitKerjaService.DeleteUnitKerja(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Unit Kerja Berhasil Di Delete",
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
  getUnitKerja,
  AddUnitKerja,
  EditUnitKerja,
  DeleteUnitKerja,
  UnitKerjaById,
};
