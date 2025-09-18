import mysql from "mysql"
import dotenv from "dotenv";

dotenv.config();

const db = mysql.createConnection({
  host:"localhost",
  user:"root",
  password: process.env.DB_PASSWORD,
  database:"blog"
})

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err.message);
    return;
  }
  console.log("MySQL connected to", db.config.database);
});

export default db;
