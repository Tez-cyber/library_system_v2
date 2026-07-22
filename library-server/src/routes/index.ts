import { Express, Request, Response } from "express"
import authRoutes from "./auth.route"

export function registerRoutes(app: Express) {

    // test server
    app.get("/health", (req: Request, res: Response) => {
        res.status(200).json({ message: "Server is running properly" });
    })


    app.use("/auth", authRoutes)
}