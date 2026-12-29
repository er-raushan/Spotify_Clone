import usermodel from '../models/user.model.js'
import crypto from 'crypto';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

async function register(req,res){
    const {username, email,password,role="user"}= req.body;

    const isUserAlreadyExist=await usermodel.findOne({
        $or:[
            {email},
            {username}
        ]
    })

    if(isUserAlreadyExist){
        return res.status(409).json({
            message:"username or email already exist"
        })
    }
    // const HashPassword =await crypto.createHash('sha256').update(password).digest("hex");

    const HashedPassword=await bcrypt.hash(password,10);

    const user=await usermodel.create({
        username,
        email,
        role,
        password: HashedPassword
    })
    const token=jwt.sign({
        id: user._id,
        role: user.role,
    },process.env.JWT_SECRET,{expiresIn:"3d"});

    res.cookie("token",token);

    return res.status(201).json({
        message:"user registered successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            password:user.password,
            role:user.role
        }
    })
}


async function loginUser(req,res) {
    const {username,email,password} = req.body ;
    console.log(username)

    const user=await usermodel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(!user){
        return res.status(401).json({
            message:"invalid Credentials"
        })
    }

    const isPasswordvalid= await bcrypt.compare(password,user.password);

    if(!isPasswordvalid){
        return res.status(401).json({message:"Invalid credential"});
    }

    const token=jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET,{expiresIn:"3d"});

    res.cookie("token",token)

    return res.status(200).json({
        message:"user logged in successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            password:user.password,
            role:user.role
        }
    })


    
}

export async function logoutUser(req,res) {
    res.clearCookie("token");
    res.status(200).json({
      message:"User logout successfully"
    })
  
}


export default { register , loginUser ,logoutUser}