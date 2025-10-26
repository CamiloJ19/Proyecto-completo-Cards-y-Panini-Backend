const express = require('express');
const dotenv = require('dotenv');
const sequelize = require('./models');
const Team = require('./models/team');
const Player = require('./models/player');
const teamRoutes = require('./routes/teamRoutes');
const playerRoutes = require('./routes/playerRoutes');

dotenv.config();
const app = express();
app.use(express.json());

app.use('/api/teams', teamRoutes);
app.use('/api/players', playerRoutes);

// Sincroniza la base de datos y agrega datos iniciales
sequelize.sync({ force: true }).then(async () => {
  console.log('Base de datos sincronizada ');

  // Equipos iniciales
  const team1 = await Team.create({ name: 'FC Barcelona', country: 'España' });
  const team2 = await Team.create({ name: 'Manchester City', country: 'Inglaterra' });

  // Jugadores iniciales
  await Player.create({ name: 'Lionel Messi', position: 'Delantero', rating: 95, TeamId: team1.id });
  await Player.create({ name: 'Kevin De Bruyne', position: 'Mediocampista', rating: 92, TeamId: team2.id });

  console.log('Datos iniciales insertados ');
});

app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`);
});