const express = require("express");
const ejs = require("ejs");
const path = require("path");
const exampleRouter = express.Router();
const multer = require("multer");
const fs = require("fs");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "assets/example"); // Make sure this folder exists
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
const food = [{ name: "Apple", image: "apple.jpg" }];

exampleRouter.get("/food", (req, res) => {
  try {
    res.render("food", {
      food: food,
    });
  } catch (error) {
    console.log(error);

    res.send("Yo error!");
  }
});

exampleRouter.post("/food", upload.single("image"), (req, res) => {
  try {
    console.log(req.file);

    console.log(req.body);
    food.push({ name: req.body.name, image: req.file.filename });
    res.redirect("/example/food");
  } catch (error) {
    console.log(error);

    res.send("Yo error");
  }
});

exampleRouter.delete("/food/:id", (req, res) => {
  try {
    const { id } = req.params;
    if (id >= 0 && id < food.length) {
      fs.unlinkSync(`./assets/example/${food[id].image}`);
      food.splice(id, 1);
    }

    res.redirect("/example/food");
  } catch (error) {
    console.log(error);

    res.send("Yo error");
  }
});

exampleRouter.get("/food/:id", (req, res) => {
  try {
    const { id } = req.params;
    const foodItem = food[id];
    res.render("editPage", {
      foodItem: foodItem,
      index:id
    });
  } catch (error) {
    console.log(error);

    res.send("Yo error");
  }
});

exampleRouter.put("/food/:id",upload.single("image"),(req,res)=>{
  try {
  
    const { id } = req.params;
    let file=req.file;
    let foodItem=food[id];
    let data=req.body;
    console.log(file,"file",data,"data");
    
    if(file!=undefined){
         fs.unlinkSync(`./assets/example/${food[id].image}`);
           food[id]={...foodItem,...data,image:file.filename}
    }else{
      food[id]={...foodItem,...data}
    }
    res.redirect("/example/food")
  } catch (error) {
    res.send("YO error")
    console.log(error);
  }
})

module.exports = exampleRouter;
