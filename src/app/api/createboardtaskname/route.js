import { BoardModel } from "@/models/BoardModel"
import { BoardTaskName } from "@/models/BoardTask"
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
  
   let createBoardTask= await BoardTaskName.create({text:formData.get("text"),boardId:formData.get("boardId"),type:"taskName"})
    await BoardModel.findByIdAndUpdate(formData.get("boardId"),{$push:{boardTaskname:createBoardTask?._id}},{new:true})
  return NextResponse.json({success:true,"message":"board Task created"})
  
}