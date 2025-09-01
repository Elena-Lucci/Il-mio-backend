// Dummy database
let planets = [
  { id: 1, name: "Earth" },
  { id: 2, name: "Mars" },
];

require("dotenv").config();
import "express-async-errors";

import express, { json } from "express";
import morgan from "morgan";
import planetsRouter from "./routes/planets";

const app = express();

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

