const express = require("express");
const router = express.Router();
const { getHello } = require("../controllers/hello.controller");

// Base path for this resource
router.get("/", getHello);

module.exports = router;
