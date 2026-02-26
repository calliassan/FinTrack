const express = require("express");
const { Getdashboard } = require("../controllers/dashboardcontroller");
const { UserAuthorization } = require("../authorization/userauth");
const router = express.Router();
router.get("/getdashboard", UserAuthorization, Getdashboard);
module.exports = router;
