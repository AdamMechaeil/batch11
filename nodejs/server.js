const express= require("express");
const path = require("path");
const ejs=require("ejs")
const methodOverride=require("method-override")
const studentRouter = require("./routes/student");
const exampleRouter = require("./routes/example");
const app=express();

/////////setting up  the view
app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))

////////// static

app.use(express.static(path.join(__dirname,"assets")))


////// urlencoded

app.use(express.urlencoded({extended:true}))
app.use(methodOverride("_method"))
app.use(express.json())
app.get("/",(req,res)=>{
   res.send("Hello")
})

app.post("/sayhello",(req,res)=>{
    console.log(req.body);
    res.send("Sorry bro")
})

app.get("/query",(req,res)=>{
    console.log(req.query);
    res.send("Yoyoyo")
})

app.use("/students",studentRouter)
app.use("/example",exampleRouter)

app.listen(8000,()=>{
    console.log("server is running");
    
})
