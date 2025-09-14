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
     parent:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"folder"
     },
     subparent:{
        type:mongoose.Types.ObjectId,
        ref:"childfolder"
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
export let childFolderModel=mongoose.model("childfolder",folderSchema)