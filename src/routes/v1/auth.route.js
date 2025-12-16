const express = require("express");
const { LoginController } = require("../../controller/login.controller.js");

const authRouter = express.Router();

authRouter.post("/login", LoginController);

module.exports = authRouter;
