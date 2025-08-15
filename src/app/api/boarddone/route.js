import { BoardDoneModel } from "@/models/BoarddoneModel"
import { BoardModel } from "@/models/BoardModel"
import { BoardProcessModel } from "@/models/BoardProcess"
import { BoardTaskName } from "@/models/BoardTask"
import { BoardTodoModel } from "@/models/BoardTodo"
import { NextResponse } from "next/server"

export async function POST(req) {
  let formData=await req.formData()
  if (!formData.get("text")) {
    return NextResponse.json({success:false,"message":"please add text"})
  }
  if (!formData.get("boardId")) {
    return NextResponse.json({success:false,"message":"please add Board Id"})
  }
  let findBoard=await BoardModel.findById(formData.get("boardId"))
  if (findBoard==null) {
    return NextResponse.json({success:true,"message":"board  not found"})
  }
  
   let createBoardTask= await BoardDoneModel.create({text:formData.get("text"),boardId:formData.get("boardId"),type:"Done"})
    await BoardModel.findByIdAndUpdate(formData.get("boardId"),{$push:{boardDone:createBoardTask?._id}},{new:true})
  return NextResponse.json({success:true,"message":"board Task created"})
  
}