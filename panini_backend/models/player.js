const { DataTypes } = require('sequelize');
const sequelize = require('./index');
const Team = require('./team');

const Player = sequelize.define('Player', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  position: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});


Team.hasMany(Player);
Player.belongsTo(Team);

module.exports = Player;