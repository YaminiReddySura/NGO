const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),
  ssl: {
    ca: fs.readFileSync(
      path.join(__dirname, "../../certs/isrgrootx1.pem")
    ),
    minVersion: "TLSv1.2",
    rejectUnauthorized: true
  }
});

db.connect((err) => {
  if (err) {
    console.log("Database Connection Failed:", err.message);
    return;
  }

  console.log("TiDB Cloud Connected Successfully!");
});

module.exports = db;