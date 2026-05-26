const express = require('express');
const router = express.Router();
const { getCharacters } = require('../controllers/rickandmorty.controller');

// Define the endpoint
router.get('/characters', getCharacters);

module.exports = router;