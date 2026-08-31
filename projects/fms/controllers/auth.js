const users = []
import bcrypt from "bcrypt"
export async function signup(req,res){
    try {
        
        let {file}=req;
        let {body}=req;
        let salt= await bcrypt.genSalt(12);
        let hashedPassword=await bcrypt.hash(body.password,salt)
        let incomingUser = {
            ...body,dp:file.filename,password:hashedPassword
        }
        console.log(incomingUser);
        
        users.push(incomingUser);
        console.log(users);
        res.status(201).send("Hola amigo! Kaise ho thik ho?")
    } catch (error) {
        console.log(error);
        res.status(403).send("Boooooooooooooooo!");
        
    }
}