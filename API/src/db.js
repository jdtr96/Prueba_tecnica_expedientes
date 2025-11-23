import sql from "mssql";
import config from "./config.js";

const poolPromise = new sql.ConnectionPool({

  user: config.db.user,
  password: config.db.password,
  server: config.db.server,
  database: config.db.database,
  port: config.db.port,
  options: config.db.options

}).connect().then(pool => {

  console.log("Connected to SQL Server");
  return pool;

}).catch(err => {

  console.error("DB Connection Failed:", err);
  throw err;
  
});

export { sql, poolPromise };
