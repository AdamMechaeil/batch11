const { default: mongoose } = require("mongoose");

const studentSchema = mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
         type:String,
        required:true
    },
    age:{
        type:Number
    },
    gender:{
        type:String
    },
    courseStatus:{
        type:String,
        enum:["Completed","Running"],
        default:"Running"
    },
    // studentId:{
    //     type:String,
    //     unique:true,
    //     required:true
    // }
})

const Student = mongoose.model("Student",studentSchema)
module.exports=Student
