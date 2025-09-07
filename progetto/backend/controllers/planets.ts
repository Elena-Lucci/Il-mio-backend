// controllers/planets.ts
import { Request, Response } from "express";

// Dummy database
let planets = [
  { id: 1, name: "Mercury", diameter: 4879 },
  { id: 2, name: "Venus", diameter: 12104 },
  { id: 3, name: "Earth", diameter: 12742 },
];

// GET /api/planets
export const getAll = (req: Request, res: Response) => {
  res.json(planets);
};

// GET /api/planets/:id
export const getOneById = (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const planet = planets.find(p => p.id === id);
  if (!planet) return res.status(404).json({ message: "Planet not found" });
  res.json(planet);
};

// POST /api/planets
export const create = (req: Request, res: Response) => {
  const newPlanet = { id: Date.now(), ...req.body };
  planets = [...planets, newPlanet]; // spread operator
  res.status(201).json(newPlanet);
};

// PUT /api/planets/:id
export const updateById = (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  let found = false;

  planets = planets.map(p => {
    if (p.id === id) {
      found = true;
      return { ...p, ...req.body };
    }
    return p;
  });

  if (!found) return res.status(404).json({ message: "Planet not found" });
  res.json({ message: "Planet updated" });
};

// DELETE /api/planets/:id
export const deleteById = (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const originalLength = planets.length;
  planets = planets.filter(p => p.id !== id);
  if (planets.length === originalLength) {
    return res.status(404).json({ message: "Planet not found" });
  }
  res.json({ message: "Planet deleted" });
};
