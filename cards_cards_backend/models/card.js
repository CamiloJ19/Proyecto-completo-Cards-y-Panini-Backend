import { DataTypes } from "sequelize";
import sequelize from "./index.js";
import Type from "./type.js";
import City from "./city.js";

const Card = sequelize.define("Card", {
  name: { type: DataTypes.STRING, allowNull: false },
  powerLevel: { type: DataTypes.INTEGER, allowNull: false },
  imageUrl: { type: DataTypes.STRING },
});

Card.belongsTo(Type);
Card.belongsTo(City);

export default Card;
