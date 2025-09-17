import express from 'express';
import dotenv from "dotenv";
import routes from "./routes.js";

dotenv.config();


const app = express();
const port = 3000;
app.use(express.json());
app.use("/api", routes);

app.get("/", (req, res)=> {
  res.send("Il server è startato correttamente")
})


app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
