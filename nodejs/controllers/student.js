const Student = require("../models/student");
const bcrypt = require("bcrypt")
exports.getStudents = async function(req,res){
    try 
    {
    
        const allStudents = await Student.find();
        res.send({
            msg:"All data",
            allStudents
        })

    } catch (error) {
       res.status(500).send("Error while fetching")
       console.log(error);
    }
}

exports.addStudent = async function(req,res){
    try {
       
        let {password} = req.body;
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(password,salt);
        const studentToBeAdded = new Student({...req.body,password:hashedPassword});
        const studentAdded = await studentToBeAdded.save()
        console.log(studentAdded);
        
        res.send("Added")
    } catch (error) {
       res.status(500).send("Error while Adding")
       console.log(error);
    }
}

exports.updateStudent = async function(req,res){
    try {
        let {id} = req.params;
        const updatedData = await Student.findByIdAndUpdate(id,req.body)
        res.send("Updated!")
    } catch (error) {
       res.status(500).send("Error while Updating")
       console.log(error);
    }
}


exports.deleteStudent = async function(req,res){
    try {
         let {id} = req.params;
        const updatedData = await Student.findByIdAndDelete(id,req.body)
        res.send("Updated!")
    } catch (error) {
       res.status(500).send("Error while Delete")
       console.log(error);
    }
}
