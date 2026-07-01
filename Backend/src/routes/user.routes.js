import express from "express";
import { addToHistory, getUserHistory, login, Register } from "../controllers/user.controller.js";

const userRouter = express.Router();

userRouter.post("/register", Register);

userRouter.post("/login", login);

userRouter.post("/add_to_activity", addToHistory);

userRouter.get("/get_all_activity", getUserHistory);

export default userRouter;