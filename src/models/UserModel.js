import mongoose from 'mongoose'
let UserSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    workSpace:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"workSpace"
    },
    recentItems:[{
        type:String,
    }]
    
   
},{timestamps:true})
 mongoose.models={}
export let UserModel=mongoose.model("user",UserSchema)