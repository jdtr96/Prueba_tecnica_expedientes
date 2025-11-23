import dotenv from "dotenv";
dotenv.config();

export default {
  port: process.env.PORT || 4000,
  jwtSecret: process.env.JWT_SECRET || "cambiar_esto",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "8h",
  db: {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    port: parseInt(process.env.DB_PORT || "1433", 10),
    options: {
      encrypt: process.env.DB_ENCRYPT === "true",
      trustServerCertificate: true
    }
  }
};
