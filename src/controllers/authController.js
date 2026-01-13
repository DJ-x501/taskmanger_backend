const { prisma } = require("../config/database");
const bcrypt = require('bcrypt');
const generateToken = require("../utils/generateToken");

//register user controller
async function registerUser(req,res){
    const {username,email,password,name} = req.body;

    if(!username || !email || !password || !name){
        return res.status(400).json({status:false,message: "All fields are required"});
    }
        
    try{
        const existingUser = await prisma.user.findUnique({
            where: { email: email},
        });
        if(existingUser){
            return res.status(401).json({status:false,message:"user already exists"})
        }
        const existingUsername =  await prisma.user.findUnique({
            where: { username: username},
        });
        if(existingUsername){
            return res.status(401).json({status:false,message:"Username already taken"})
        }
        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = await prisma.user.create({
            data:{
                username: username,
                email: email,
                password: hashedPassword,
                name: name,
            }
        })
        const token = generateToken(newUser)
        return res.status(201).json({status:true,message:"User registered successfully",data:newUser,token:token})
    }catch(err){
        return res.status(500).json({status:false,message:"Internal server error",error: err.message} )
    }
}



//login user controller

async function loginUser(req,res){
    const {name,password} = req.body;
    if(!name || !password){
        return res.status(400).json({status:false,message: "Email/Username and Password are required"});
    }
    try{
        let user;
        if(name){
            user = await prisma.user.findUnique({
                where: { email: name},
            });
        }else if(name){
            user = await prisma.user.findUnique({
                where: { username: name},
            });
        }
        if(!user){
            return res.status(401).json({status:false,message:"Invalid credentials"})
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({status:false,message:"Invalid credentials"})
        }
        const token = generateToken(user)
        return res.status(200).json({status:true,message:"Login successful",data:user,token:token})
    }catch(err){
        return res.status(500).json({status:false,message:"Internal server error",error: err.message} )
    }
}


module.exports = {registerUser,loginUser};