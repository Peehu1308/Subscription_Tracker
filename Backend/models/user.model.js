import mongoose from "mongooose";
import bcrypt from "bcryptjs";

const UserSchema=new mongoose.Schema({
    username:{
        type:string,
        required:true,
        trim:true,
        unique:true,
    },
    email:{
        type:string,
        required:true,
        trim:true,
        unique:true,
    },
    role:{
        type:string,
        enum:['admin','user'],
        default:'user'
    },
    password:{
        type:string,
        required:true,
        minLength:6,
        maxLength:30,
    }

},{
    timestamp:true
})

export const User=mongoose.model('User',UserSchema)