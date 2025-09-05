// // Dummy database
// let planets = [
//   { id: 1, name: "Earth" },
//   { id: 2, name: "Mars" },
// ];

import "dotenv/config";
import "express-async-errors";
import pgPromise from "pg-promise";
import express, { json } from "express";
import morgan from "morgan";
import planetsRouter from "./routes/planets.js";

const app = express();

const db = pgPromise({})("postgres://postgres:PuzzoBestia@localhost:5432/pianeti");

console.log(db)

const creaTabella = async() => {
  await db.none(`
    CREATE TABLE IF NOT EXISTS pianeti (
    id SERIAL NOT NULL PRIMARY KEY,
    nome TEXT NOT NULL
    )
    `)

    console.log("Tabella creata correttamente");
}

const popolaPianeti = async() => {
  await db.none(`
    INSERT INTO pianeti(nome)
    VALUES($1),($2)
    `, ["Giove", "Terra"])

    console.log("Avvenuto caricamento");
}

creaTabella().catch(console.error);
popolaPianeti().catch(console.error);


// Middleware
app.use(json());
app.use(morgan("dev"));

// Mount planets router
app.use("/api/planets", planetsRouter);

// Error handler (optional)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ msg: "Internal server error" });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

