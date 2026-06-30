import {User} from "../models/user.model.js"

const RegisterUser=async(res,req)=>{
    try{
        const {email,username,password}=req.body;

        if(!username || !password || !email){
            return res.status(400).json({message:"please fill all the fileds"})
        }

        const existing=await User.findOne({email:email.toLowerCase()});
        if(existing)return res.status(409).json({message:"user already exists"});

        const user=await User.create({
            username,
            email,
            password,
            loggedIn:false,
        });
        res.status(200).json({message:"user registered successfully"});
    }
    catch(err){
        console.log(err)
    }
}

const LoginUser=async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email:email.toLowerCase()});
        if(!user)return res.status(404).json({message:"user not found"});

        const isMatch=await user.comparePassword(password);
        if(!isMatch)return res.status(400).json({message:"wrong password"})

        const token=jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiredIn:"7d"}
        );

        res.status(200).json({
            message:"user logged in",
            token,
            user:{
                id:user._id,
                email:user.email,
                username:user.username,
            }
        })
    }
    catch(err){
        console.log(err);
    }
}

const Logout=async(req,res)=>{
    try{
        const {email}=req.body;
        const user=User.findOne({email});
        if(!user)return res.status(404).json({message:"user not found"});

        res.status(200).json({
            message:"logout successfull"
        });
    }
    catch(err){
        console.log(err);
    }
}

export {RegisterUser,LoginUser,logout}