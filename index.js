const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const server = express();
const dotEnv = require("dotenv");
dotEnv.config();
const userRoute = require("./Routes/userroutes");
const transactionRoute = require("./Routes/transactionroute.js");
const dashboardroute = require("./Routes/dashboardroute.js");
const PORT = process.env.PORT || 5000;
server.use(cors());
server.use(express.json());
server.use("/user", userRoute);
server.use("/transaction", transactionRoute);
server.use("/dashboard", dashboardroute);
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("DB connected successfully");
    server.listen(PORT, () => {
      console.log("listening at port", PORT);
    });
  })
  .catch((error) => {
    console.log(" could not connect to database", error.message);
  });
