const express = require("express");
const router = express.Router();
const challanController = require("../controllers/challanController");

router.post("/add", challanController.createChallan);
router.post("/", challanController.createChallan);
router.get("/", challanController.listChallans);

module.exports = router;
