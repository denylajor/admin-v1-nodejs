import jwt from "jsonwebtoken";
import env from "../config/env.js";

export default function (req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      responseCode: 401,
      responseMessage: "UnAuthorized User",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, env.jwt.secret);

    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      responseCode: 401,
      responseMessage: "Token Invalid",
    });
  }
}
