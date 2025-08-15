import mongoose from "mongoose"
let docomentSchema=new mongoose.Schema({
    name:{
        type:String
    },
    content:{
        type:Array
    },
    kind:{
        type:String,
        default:"Docoment"
    },
    creater:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    editor:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"user"
        }],
        viewer:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"user"
        }],
},{timestamps:true})
mongoose.models={}
export let docomenrModel=mongoose.model("docoment",docomentSchema)