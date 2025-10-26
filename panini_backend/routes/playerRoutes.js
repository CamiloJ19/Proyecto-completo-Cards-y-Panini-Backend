const express = require('express');
const router = express.Router();
const Player = require('../models/player');
const Team = require('../models/team');

router.get('/', async (req, res) => {
  const players = await Player.findAll({ include: Team });
  res.json(players);
});

router.post('/', async (req, res) => {
  const player = await Player.create(req.body);
  res.json(player);
});

module.exports = router;