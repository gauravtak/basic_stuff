const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3");
const path = require("path");

const app = express();
app.use(express.json());

app.use(cors());

const dbPath = path.join(__dirname, "app.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("SQLite connection failed:", err.message);
    process.exit(1);
  }
  console.log("Connected to SQLite database");
});

db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
  )
`);

app.get("/health", (req, res) => {
  res.send("health is good");
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;

  db.run(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    function (err) {
      if (err) {
        return res.status(400).json({ error: err.message });
      }
      res.json({ id: this.lastID });
    }
  );
});

app.get("/users", (req, res) => {
  const page = req.query.page || 1;
  const limit = req.query.limit || 10;
  const offset = (page - 1) * limit;
  db.all(
    `SELECT * FROM users order by id asc limit $1 offset $2`,
    [limit, offset],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    }
  );
});

app.listen(3000, () => {
  console.log("Server is listening on port 3000");
});
