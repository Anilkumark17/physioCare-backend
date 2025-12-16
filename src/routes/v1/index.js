const express = require("express");
const authRouter = require("./auth.route.js");
const userRouter = require("./user.route.js");

const v1router = express.Router();

v1router.use("/auth", authRouter);
v1router.use("/users", userRouter);

module.exports = v1router;
