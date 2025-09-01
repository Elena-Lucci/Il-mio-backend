// Write simple Express server that listens on port 3000 (use dotenv to specify the port)
// Create a dummy "database" of planets using a let variable. (You will use this data in further exercises.)
// Configure your app (app.use()) to:
// accept JSON from the Client
// log the Client's requests

require("dotenv").config();
import "express-async-errors";

import express, { json } from "express";
import morgan from "morgan";

const app = express();

// Dummy database
let planets = [
  { id: 1, name: "Earth" },
  { id: 2, name: "Mars" },
];

// Middleware
// morgan è un middleware di logging per Express.
// Serve per registrare le richieste HTTP che il server riceve (come GET, POST, PUT, ecc.), così puoi vedere cosa succede nel tuo server mentre è in esecuzione.
app.use(morgan("dev")); //dev = stile predefinito di log molto compatto e utile durante lo sviluppo.

// Abilita il server Express a ricevere e capire i dati JSON inviati dal client (ad esempio da Postman, da un form o da una chiamata fetch()).
app.use(json());

// Basic route to test
app.get("/planets", (req, res) => {
  res.json(planets);
});

// Global error handler
app.use((req, res) => {
  res.status(500).json({ error: "Something went wrong!" });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
