import { Router } from "express";
import { object, string } from "joi";

const router = Router();

// Dummy DB
let planets = [
  { id: 1, name: "Earth" },
  { id: 2, name: "Mars" },
];

// Joi schema for validation: È una regola di validazione creata con la libreria joi
//  per controllare che i dati dei pianeti siano validi prima di salvarli o modificarli. In pratica, serve a garantire che: ogni nuovo pianeta abbia un name, il name sia una stringa, il name sia lungo almeno 2 caratteri
const planetSchema = object({
  name: string().min(2).required()
});

// GET /api/planets: return all planets (JSON) with 200
router.get("/api/planets", (req, res) => {
  res.status(200).json(planets);
});

// GET /api/planets/:id: return a planet (JSON) by id with 200
router.get("/api/planets/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const planet = planets.find(p => p.id === id);

  if (!planet) return res.status(404).json({ msg: "Planet not found" });

  res.status(200).json(planet);
});

// POST /api/planets: create a planet, return only 201 code and a success JSON with key msg
//Make sure every planet is created with id and name.
router.post("/api/planets", (req, res) => {
  const { error, value } = planetSchema.validate(req.body);

  if (error) return res.status(400).json({ msg: error.message });

  const newPlanet = {
    id: planets.length ? planets[planets.length - 1].id + 1 : 1,
    name: value.name,
  };

  planets.push(newPlanet);
  res.status(201).json({ msg: "Planet created successfully" });
});

// PUT /api/planets/:id update a planet by id, return only 200 code and a success JSON with key msg
router.put("/api/planets/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const planet = planets.find(p => p.id === id);

  if (!planet) return res.status(404).json({ msg: "Planet not found" });

  const { error, value } = planetSchema.validate(req.body);
  if (error) return res.status(400).json({ msg: error.message });

  planet.name = value.name;
  res.status(200).json({ msg: "Planet updated successfully" });
});

// DELETE /api/planets/:id
router.delete("/api/planets/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = planets.findIndex(p => p.id === id);

  if (index === -1) return res.status(404).json({ msg: "Planet not found" });

  planets.splice(index, 1);
  res.status(200).json({ msg: "Planet deleted successfully" });
});

export default router;
