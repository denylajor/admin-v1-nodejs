import bcrypt from "bcrypt";
import UserModel from "../../models/User/UserModel.js";
import { generateToken } from "../../config/jwt.js";

async function login(username, password) {
  const user = await UserModel.login(username);

  if (!user) {
    throw new Error("Username tidak ditemukan / User tidak active !");
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    throw new Error("Password salah");
  }

  const token = generateToken(user);

  delete user.password;

  return {
    token,
    user,
  };
}
// async function login(username, password, device = "unknowns") {
//   const user = await UserModel.login(username);

//   if (!user) {
//     throw new Error("Username tidak ditemukan / User tidak active !");
//   }

//   const match = await bcrypt.compare(password, user.password);

//   if (!match) {
//     throw new Error("Password salah");
//   }
//   // Cek apakah user sudah login di device lain (tanpa menghapusnya)
//   const activeSessions = await UserModel.findActiveByUserId(user.id_user);
//   const activeOnOtherDevice = activeSessions.find(
//     (session) => session.device !== device,
//   );

//   // console.log(activeSessions);

//   if (activeOnOtherDevice) {
//     throw new Error(
//       "Akun Anda sedang aktif di device lain. Silakan logout terlebih dahulu.",
//     );
//   }

//   // // Hapus semua token lama milik user ini -> device lain otomatis logout
//   // await UserModel.deleteByUserId(user.id);

//   const token = generateToken(user);

//   await UserModel.createToken({
//     token,
//     userId: user.id_user,
//     namaUser: user.nama_lengkap,
//     device,
//   });

//   delete user.password;

//   return {
//     token,
//     user,
//   };
// }

// async function findByToken(token) {
//   return await UserModel.findByToken(token);
// }

export default {
  login,
  // findByToken,
};
