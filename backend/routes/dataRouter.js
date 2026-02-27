const express = require('express');
const router = express.Router();
const { solver } = require("../controllers/dataController");

router.post("/solve", solver);

module.exports = router;