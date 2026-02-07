// import mongoose from "mongoose";
const mongoose = require("mongoose");
const FeetbackForm= new mongoose.Schema({
    name:{
        type:String,
    },
    rating:{
        type:Number,
    },
    comment:{
        type:String,
    }
})
module.exports=mongoose.mongoose.model("Feedback",FeetbackForm)