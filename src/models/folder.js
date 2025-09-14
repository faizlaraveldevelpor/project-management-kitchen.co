import mongoose from "mongoose"
let folderSchema=new mongoose.Schema({
    name:{
        type:String,

    },
    boards:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"board"
    }],
    docoments:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"docoment"
    }],
    creater:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
   
    child:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"childfolder"
    }],
    member:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    }]
},{timestamps:true})
mongoose.models={}
export let FolderModel=mongoose.model("folder",folderSchema)