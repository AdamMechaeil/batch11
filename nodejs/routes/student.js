const express = require("express");
const studentRouter = express.Router();

let students = [
  { name: "YO", age: 12, gender: "male" },
  { name: "ye", age: 37, gender: "male" },
  { name: "hi", age: 24, gender: "female" },
];


studentRouter.get("/getStudents",(req,res)=>{
    res.send(students)
})

studentRouter.post("/addStudent",(req,res)=>{
    students.push(req.body);
    res.send("Added")
})

studentRouter.put("/updateStudent/:name",(req,res)=>{
    students.forEach((e,i)=>{
        if(e.name==req.params.name){
            let temp={...e,...req.body};
            students[i]=temp
        }
    });
    res.send("Modified");
})

studentRouter.delete("/deleteStudent/:name",(req,res)=>{
    students=students.filter((ele)=>{
         if(ele.name!=req.params.name) return true
    })

    res.send("deleted")
})

module.exports = studentRouter;
