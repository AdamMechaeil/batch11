const express= require("express");
const ejs=require("ejs")
const path=require("path")
const exampleRouter=express.Router();
const multer=require("multer")
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'assets/example'); // Make sure this folder exists
  },
  filename: function (req, file, cb) {
    // Generate a unique prefix to prevent overwriting files with identical names
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    
    // Extract the original file extension (e.g., '.jpg', '.png')
    const ext = path.extname(file.originalname);
    
    // Pass the complete filename with the extension back to Multer
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({ storage: storage });
let food=[{name:"Apple",image:"apple.jpg"}]

exampleRouter.get("/food",(req,res)=>{
  try {
      res.render("food",{
        food:food
      })
  } catch (error) {
    console.log(error);
    
    res.send("Yo error!")
  }
})

exampleRouter.post("/add",upload.single("image"),(req,res)=>{
    try {
        console.log(req.file);
        
        console.log(req.body);
        food.push({name:req.body.name,image:req.file.filename})
        res.redirect("/example/food")
    } catch (error) {
        console.log(error);
        
        res.send("Yo error")
    }
    
})


module.exports=exampleRouter