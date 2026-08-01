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

export default {
  login,
};
