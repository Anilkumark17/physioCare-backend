const express = require("express");
const { getUserProfile } = require("../../controller");
const {autherization}=require("../../middleware/auth.middleware.js");

const userRouter = express.Router();

userRouter.get("/me", autherization, getUserProfile);

module.exports = userRouter;
