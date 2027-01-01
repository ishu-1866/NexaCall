import express from "express";
import {createServer} from "node:http";
import {Server} from "socket.io";
import mongoose from "mongoose";
import {connectToSocket} from "./controller/socketManager.js";
import cors from "cors";
import userRoutes from "./routes/users.routes.js";


const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port",(process.env.PORT || 8080));
app.use(cors());
app.use(express.json({limit :"40kb"}));
app.use(express.urlencoded({limit :"40kb", extended: true}));
app.use("/api/v1/users",userRoutes);


const start = async ()=>{
    app.set("mongo_user");
    const connectDb = await mongoose.connect("mongodb+srv://Ishu_videocall:1Uy26wR7lWp3ikzI@cluster0.vjiv0m8.mongodb.net/?compressors=zlib");

    console.log(`MONGO Connected DB HOST :${connectDb.connection.host}`);
    server.listen(app.get("port") ,()=>{
        console.log("Listening on port 8080 ")
    });
}
start();