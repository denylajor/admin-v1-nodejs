import jwt from "jsonwebtoken";
import env from "../config/env.js";
// import AuthService from "../services/Auth/AuthService.js";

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

// export default async function (req, res, next) {
//   const authHeader = req.headers.authorization;

//   if (!authHeader) {
//     return res.status(401).json({
//       success: false,
//       responseCode: 401,
//       responseMessage: "UnAuthorized User",
//     });
//   }

//   const token = authHeader.split(" ")[1];

//   try {
//     const decoded = jwt.verify(token, env.jwt.secret);

//     const storedToken = await AuthService.findByToken(token);

//     if (!storedToken) {
//       return res.status(401).json({
//         success: false,
//         responseCode: 401,
//         responseMessage: "Sesi tidak valid, silakan login ulang",
//       });
//     }

//     if (new Date(storedToken.expired_at) < new Date()) {
//       return res.status(401).json({
//         success: false,
//         responseCode: 401,
//         responseMessage: "Token sudah expired",
//       });
//     }

//     req.user = decoded;

//     next();
//   } catch (err) {
//     return res.status(401).json({
//       success: false,
//       responseCode: 401,
//       responseMessage: "Token Invalid",
//     });
//   }
// }
