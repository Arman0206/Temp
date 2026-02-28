const express = require('express');
const router = express.Router();
const { solver, solve_path } = require("../controllers/dataController");

router.post("/solve", solver);
router.post("/solve_by_path", solve_path);

module.exports = router;