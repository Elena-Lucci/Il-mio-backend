import express from "express";
import db from "./db.js";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import authorize from "./authorize.js"; // middleware
import passport from "./passport.js";

dotenv.config();
const SECRET = process.env.SECRET;
const router = express.Router();

// Middleware personalizzato per l'autorizzazione
const authorize = (req, res, next) => {
  passport.authenticate("jwt", { session: false }, (err, user) => {
    if (err || !user) {
      return res.status(401).json({ error: "Non autorizzato" });
    }
    req.user = user; // Assegna utente verificato alla richiesta
    next();
  })(req, res, next);
};

// Logout
router.get("/users/logout", authorize, async (req, res) => {
  try {
    await db.none("UPDATE users SET token = NULL WHERE id = $1", [req.user.id]);
    res.json({ message: "Logout effettuato con successo" });
  } catch (err) {
    res.status(500).json({ error: "Errore durante il logout" });
  }
});

// Rotta protetta: caricamento immagine pianeta
router.post("/upload-planet", authorize, (req, res) => {
  res.json({ message: `Ciao ${req.user.username}, il tuo file è stato ricevuto.` });
});

export default router;
