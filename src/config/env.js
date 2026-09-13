import dotenv from "dotenv";

dotenv.config();

export default {
  app: {
    name: process.env.APP_NAME,
    port: process.env.APP_PORT || 3306,
    env: process.env.NODE_ENV || "development",
  },

  database: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  },

  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  },
};
