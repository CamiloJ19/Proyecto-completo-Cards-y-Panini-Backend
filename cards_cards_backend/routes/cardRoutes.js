import express from "express";
import Card from "../models/card.js";
import Type from "../models/type.js";
import City from "../models/city.js";

const router = express.Router();

router.get("/cards", async (req, res) => {
  const cards = await Card.findAll({ include: [Type, City] });
  res.json(cards);
});

router.post("/cards", async (req, res) => {
  const { name, powerLevel, imageUrl, TypeId, CityId } = req.body;
  const card = await Card.create({ name, powerLevel, imageUrl, TypeId, CityId });
  res.json(card);
});

export default router;
