import express from 'express';
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import routes from "./routes.js";
import passport from "./passport.js";

dotenv.config();


const app = express();
const port = 3000;
app.use(express.json()); 

app.get("/", (req, res)=> {
  res.send("Il server è startato correttamente")
})


app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
