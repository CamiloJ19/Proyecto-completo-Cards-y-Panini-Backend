import express from "express";
import sequelize from "./models/index.js";
import cardRoutes from "./routes/cardRoutes.js";
import Type from "./models/type.js";
import City from "./models/city.js";
import Card from "./models/card.js";

const app = express();
app.use(express.json());
app.use("/api", cardRoutes);

sequelize.sync({ force: true }).then(async () => {
  console.log(" Base de datos creada");
  await Type.bulkCreate([
    { name: "Fuego" },
    { name: "Tierra" },
    { name: "Aire" },
  ]);
  await City.bulkCreate([
    { name: "Tokio" },
    { name: "París" },
    { name: "Bogotá" },
  ]);
  await Card.bulkCreate([
  { name: "Dragón Rojo", powerLevel: 95, imageUrl: "https://miimagen.com/dragon.png", TypeId: 1, CityId: 1 },
  { name: "Gólem de Tierra", powerLevel: 80, imageUrl: "https://miimagen.com/golem.png", TypeId: 2, CityId: 3 },
  { name: "Águila Celestial", powerLevel: 85, imageUrl: "https://miimagen.com/aguila.png", TypeId: 3, CityId: 2 }
]);
console.log("✅ Cartas de ejemplo insertadas");

  console.log(" Datos iniciales insertados");
});

app.listen(3000, () => console.log("🚀 Servidor Cards & Cards en http://localhost:3000"));
