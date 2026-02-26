const express = require("express");
const { UserAuthorization } = require("../authorization/userauth");
const {
  Addtransaction,
  Transactionexplorer,
  Updatetransaction,
  DeleteTransaction,
  getsingtransaction,
} = require("../controllers/transactioncontroller.js");
const router = express.Router();
router.post("/addtransaction", UserAuthorization, Addtransaction);
router.get("/gettransactions", UserAuthorization, Transactionexplorer);
router.put("/updatetransaction/:id", UserAuthorization, Updatetransaction);
router.delete("/deletetransaction/:id", UserAuthorization, DeleteTransaction);
router.get("/gettransaction/:id", UserAuthorization, getsingtransaction);
module.exports = router;
