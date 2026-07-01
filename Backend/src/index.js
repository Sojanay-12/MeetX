import express from "express";

import { createServer } from "node:http"; //since our socket server is running differently and our express server is also running on different port so it is used to connect both. 

import { Server } from "socket.io";
import dotenv from "dotenv";

import mongoose from "mongoose";

import cors from "cors";

import { ConnectToSocket } from "./controllers/socketManager.js";

import userRouter from "./routes/user.routes.js";

dotenv.config();
const app = express();
const server = createServer(app);
const io = ConnectToSocket(server);

app.set("port", (process.env.PORT || 8000))

app.use(cors());
app.use(express.json({limit: "40kb"}));
app.use(express.urlencoded({ limit: "40kb", extended: true }));
app.use(userRouter);

mongoose.connect(process.env.DBURL).then(()=> {
  server.listen(app.get("port"), ()=> {
    console.log("Listening at port 8000...")
  })
})