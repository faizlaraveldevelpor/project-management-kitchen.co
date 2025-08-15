import mongoose from "mongoose"
let BoardSchma=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    kind:{
        type:String,
        default:"board"
    },
   boardTaskname:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"boardtaskname"
   }],
   boardTodo:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"boardtodo"
   }],
   boardProcess:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"boardprocess"
   }],
   boardDone:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"boardDone"
   }],
   workSpaceId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"workSpace"
   },
   
    admin:{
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
export let BoardModel=mongoose.model("board",BoardSchma)