import { response } from "express";
import AuthService from "../../services/Auth/AuthService.js";

async function login(req, res) {
  try {
    const { username, password } = req.body;

    const result = await AuthService.login(username, password);

    res.json({
      success: true,
      responseCode: 200,
      responseMessage: "Login berhasil",
      data: {
        token: result.token,
        user: {
          id_user: result.user.id_user,
          id_jabatan: result.user.id_jabatan,
          id_unitkerja: result.user.id_unitkerja,
          nama_lengkap: result.user.nama_lengkap,
          username: result.user.username,
          pn: result.user.pn,
          nama_divisi: result.user.nama_divisi,
          nama_bagian: result.user.nama_bagian,
          nama_jabatan: result.user.nama_jabatan,
          nama_unitkerja: result.user.nama_unitkerja,
          group_unitkerja: result.user.group_unitkerja,
          kode_unitkerja: result.user.kode_unitkerja,
        },
      },
    });
  } catch (err) {
    res.status(401).json({
      success: false,
      responseCode: 401,
      responseMessage: err.message,
    });
  }
}

export default {
  login,
};
