import express from "express";
import passport from "./passport.js";
import db from "./db.js";
import firmaToken from "./jwt.js";

const router = express.Router();

// Registrazione
router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  try {
    await db.none(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3)',
      [username, email, password]
    );
    res.status(201).json({ message: "Utente registrato con successo" });
  } catch (err) {
    res.status(500).json({ error: "Errore nella registrazione" });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await db.one(
      'SELECT * FROM users WHERE email = $1 AND password = $2',
      [email, password]
    );

    const token = firmaToken(user);
    await db.none("UPDATE users SET token = $1 WHERE email = $2", [token, email]);

    res.json({ token });
  } catch (err) {
    res.status(401).json({ error: "Credenziali non valide" });
  }
});

// Rotta protetta
router.get(
  "/protected",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    res.json({ message: `Ciao ${req.user.email}, hai accesso!` });
  }
);

export default router;
