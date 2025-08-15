import mongoose from "mongoose";
let BoardTodoSchema=new mongoose.Schema({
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
    
})
mongoose.models={}
export let BoardTodoModel=mongoose.model("boardtodo",BoardTodoSchema)