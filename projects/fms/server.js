import express from "express";
import compression from "compression";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import fileRouter from "./routes/file.js";
import authRouter from "./routes/auth.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({path:"./config/config.env"});
const app=express();
app.set("view engine","ejs")
app.use("/assets", express.static(path.join("assets")));

app.use(compression())

app.get("/health",(req,res)=>{
    res.send("Healthy!!!")
})

app.use("/file",fileRouter)
app.use("/auth",authRouter)
app.listen(process.env.PORT,()=>{
    console.log("Server is running");
})
