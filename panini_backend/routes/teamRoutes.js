const express = require('express');
const router = express.Router();
const Team = require('../models/team');

router.get('/', async (req, res) => {
  const teams = await Team.findAll();
  res.json(teams);
});

router.post('/', async (req, res) => {
  const team = await Team.create(req.body);
  res.json(team);
});

module.exports = router;