import express from "express";
import { helloFile } from "../controllers/file.js";
const fileRouter=express.Router();

fileRouter.get("/helloFile",helloFile)
// fileRouter.get("/",

export default fileRouter