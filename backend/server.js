// backend/server.js

const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();

// --- Middleware ---
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Test DB Connection
pool.connect((err) => {
  if (err) {
    console.error("Database connection error:", err.stack);
  } else {
    console.log("Connected to PostgreSQL successfully!");
  }
});

// --- Routes ---

// GET all notes
app.get("/notes", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM notes ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching notes:", err);
    res.status(500).json({ error: "Error fetching notes" });
  }
});

// POST a new note (Fixed: Removed duplicate and consolidated error handling)
app.post("/notes", async (req, res) => {
  const { content } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO notes (content) VALUES ($1) RETURNING *",
      [content]
    );
    res.json(result.rows[0]);
  } catch (err) {
    // This sends the SPECIFIC database error to your browser console
    console.error(err); 
    res.status(500).json({ error: err.message, detail: err.detail });
  }
});

// DELETE a note
app.delete("/notes/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("DELETE FROM notes WHERE id = $1", [id]);
    
    // Check if anything was actually deleted
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Note not found" });
    }
    
    res.json({ success: true });
  } catch (err) {
    console.error("Error deleting note:", err);
    res.status(500).json({ error: "Error deleting note" });
  }
});

// --- Start server ---
// Defaults to 3000 if PORT is not in your .env file
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});