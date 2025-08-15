import mongoose from "mongoose";
let BoardTaskSchema=new mongoose.Schema({
    text:{
        type:Object
    },
    assign:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    dueDate:{
        type:String
    },
    boardId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"board"
    },
    type:{
        type:String
    },
    label:[
        {
            type:String
        }
    ]
    
},{timestamps:true})
mongoose.models={}
export let BoardTaskName=mongoose.model("boardtaskname",BoardTaskSchema)