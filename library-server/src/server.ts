import express, { Express, Request, Response } from "express";
import cors from "cors";
import mongoose from "mongoose";
import { config } from "./config/db";


const PORT = config.server.port;
const app:Express = express()

// MIDDLEWARES
app.use(express.json());
app.use(cors());


(async function startUp() {
    try {
        await mongoose.connect(config.mongo.url, {w: "majority", retryWrites: true, authMechanism: 'DEFAULT'});
        

        console.log("MongoDb connection successful")
        app.get("/health", (req: Request, res: Response) => {
            res.status(200).json({ message: "Server is running properly"});
        })
        
        app.listen(PORT, () => {
            console.log(`Server running on PORT: ${PORT}`)
        })
        
    } catch (error) {
        console.log("couldn't make connection to the db", error)
    }
})();
