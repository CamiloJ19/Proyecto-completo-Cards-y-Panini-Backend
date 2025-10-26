import { DataTypes } from "sequelize";
import sequelize from "./index.js";

const Type = sequelize.define("Type", {
  name: { type: DataTypes.STRING, allowNull: false }
});

export default Type;
