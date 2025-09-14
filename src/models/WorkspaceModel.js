import mongoose from 'mongoose'
let WorkSpaceSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    boards:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"board"
    }],
    docoment:[{
        type:Array
    }],
    creater:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    members:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        
    }],
    someOneAddedYou:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"board"
    }],
    someOneAddedYouDocoment:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"docoment"
    }],
    someOneAddedYouFolder:[
        
     {
    
        type:mongoose.Schema.Types.ObjectId,
        ref:"folder"
    }

        
    ]
})
mongoose.models={}
export let WorkspaceModel=mongoose.model("workSpace",WorkSpaceSchema)