import mongoose from "mongoose";

const SubscriptionSchema=new mongoose.Schema({
    user_id:{
        type:string,
        required:true,
    },
    name:{
        type:string,
        required:true,

    },
    category:{
        type:string,
        enum:["entertainment",'utility',"misc"],
        default:'misc',

    },
    Due:{
        type:date,
        required:true,
    },




},{
    timestamp:true
});

export const subscription=new mongoose.Schema("Subscription",SubscriptionSchema);