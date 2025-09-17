import express from "express";
import db from "./db.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const SECRET = process.env.SECRET;

const router = express.Router();

// POST /users/signup
router.post("/users/signup", async (req, res) => {
  const { username, password } = req.body;

  try {
    await db.none(
      "INSERT INTO users (username, password) VALUES ($1, $2)",
      [username, password]
    );
    res.status(201).json({ msg: "Signup successful. Now you can log in." });
  } catch (err) {
    console.error("Errore signup:", err);
    res.status(500).json({ error: "Errore durante la registrazione" });
  }
});

// POST /users/login
router.post("/users/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await db.oneOrNone(
      "SELECT * FROM users WHERE username = $1",
      [username]
    );

    if (!user || user.password !== password) {
      return res.status(401).json({ error: "Credenziali non valide" });
    }

    // Firma il token con id e username
    const payload = {
      id: user.id,
      username: user.username,
    };

    const token = jwt.sign(payload, SECRET, { expiresIn: "1h" });

    // Salva il token nel DB
    await db.none("UPDATE users SET token = $1 WHERE id = $2", [token, user.id]);

    // Rispondi con token e dati
    res.json({
      token,
      id: user.id,
      username: user.username,
    });
  } catch (err) {
    console.error("Errore login:", err);
    res.status(500).json({ error: "Errore durante il login" });
  }
});

export default router;
