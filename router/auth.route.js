const express = require("express");
const router = express.Router();
const authController = require("../controler/auth.controller");


router.post("/register", authController.register);
router.get("/activation/:id", authController.activate);

module.exports = router;