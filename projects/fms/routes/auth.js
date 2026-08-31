import express from "express";
import { signup } from "../controllers/auth.js";
import path from "path"
import multer from "multer";
const authRouter=express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "assets/profilePicture"); // Make sure this folder exists
  },
  filename: function (req, file, cb) {
    // Generate a unique prefix to prevent overwriting files with identical names
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

    // Extract the original file extension (e.g., '.jpg', '.png')
    const ext = path.extname(file.originalname);

    // Pass the complete filename with the extension back to Multer
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

const upload = multer({ storage: storage });

authRouter.post("/signup",upload.single("dp"),signup)


export default authRouter