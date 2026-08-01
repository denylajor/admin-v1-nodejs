import jwt from "jsonwebtoken";
import env from "../config/env.js";

export const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id_user,
      username: user.username,
      role: user.nama_jabatan,
      divisi: user.nama_divisi,
      bagian: user.nama_bagian,
    },
    env.jwt.secret,
    {
      expiresIn: env.jwt.expiresIn,
    },
  );
};

export const verifyToken = (token) => {
  return jwt.verify(token, env.jwt.secret);
};
