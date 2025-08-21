const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

//  Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// agar koi direct route ho toh index.html serve karna (SPA ke liye)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// ---------- MySQL + API Routes ----------

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "blogdb"
});

// ✅ Create Blog Table if not exists
db.query(`
  CREATE TABLE IF NOT EXISTS blogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`);

// Get all blogs
app.get("/api/blogs", (req, res) => {
  db.query("SELECT * FROM blogs ORDER BY created_at DESC", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// Add blog
app.post("/api/blogs", (req, res) => {
  const { title, content } = req.body;
  db.query("INSERT INTO blogs (title, content) VALUES (?, ?)", [title, content], (err, result) => {
    if (err) throw err;
    res.json({ message: "Blog added", id: result.insertId });
  });
});

// Get single blog
app.get("/api/blogs/:id", (req, res) => {
  db.query("SELECT * FROM blogs WHERE id = ?", [req.params.id], (err, result) => {
    if (err) throw err;
    res.json(result[0]);
  });
});

// Update blog
app.put("/api/blogs/:id", (req, res) => {
  const { title, content } = req.body;
  db.query("UPDATE blogs SET title = ?, content = ? WHERE id = ?", [title, content, req.params.id], (err) => {
    if (err) throw err;
    res.json({ message: "Blog updated" });
  });
});

// Delete blog
app.delete("/api/blogs/:id", (req, res) => {
  db.query("DELETE FROM blogs WHERE id = ?", [req.params.id], (err) => {
    if (err) throw err;
    res.json({ message: "Blog deleted" });
  });
});

app.listen(5000, () => console.log("✅ Server running at http://localhost:5000"));
