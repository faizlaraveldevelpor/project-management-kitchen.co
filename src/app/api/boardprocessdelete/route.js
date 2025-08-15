import { cookieCheck } from "@/Config/Cookie compare"
import { DB } from "@/Config/DB"
import { BoardDoneModel } from "@/models/BoarddoneModel"
import { BoardModel } from "@/models/BoardModel"
import { BoardProcessModel } from "@/models/BoardProcess"
import { BoardTaskName } from "@/models/BoardTask"
import { BoardTodoModel } from "@/models/BoardTodo"
import { UserModel } from "@/models/UserModel"
import { WorkspaceModel } from "@/models/WorkspaceModel"
import { NextResponse } from "next/server"

export async function DELETE(req) {
    let formData=await req.formData()
    console.log(formData);
    
    let cookieCompare=await cookieCheck()
 if (cookieCompare=="your are not login") {
       return NextResponse.json({success:false,"message":"your are not login"})
 }
    if (!formData.get("tasknameID")) {
        return NextResponse.json({success:false,"message":"task name id is not found"})
    }
    if (!formData.get("boardID")) {
        return NextResponse.json({success:false,"message":"board id is not found"})
    }
   await DB()
   let tasknameFind= await BoardProcessModel.findById(formData.get("tasknameID"))
   if (!tasknameFind) {
return NextResponse.json({success:false,"message":"task name is not found"})
   }
   if (tasknameFind?.boardId.toString()!==formData.get("boardID").toString()) {
    return NextResponse.json({success:false,"message":"board id is not found"})
   }
      if (!formData.get("workspaceId")) {
        return NextResponse.json({success:false,"message":"workspace id not found"})
      }
     let workSpacefind= await WorkspaceModel.findById(formData.get("workspaceId"))
    let find_board= workSpacefind.boards.find((id)=>id.toString()==formData.get("boardID".toString()))
    if (!find_board) {
    return NextResponse.json({success:false,"message":"this board is not your"})
    }
    await BoardProcessModel.findByIdAndDelete(formData.get("tasknameID"),{new:true})
    await BoardModel.findByIdAndUpdate(formData.get("boardID"),{$pull:{boardProcess:formData.get("tasknameID")}},{new:true})
    return NextResponse.json({success:true,"message":"delete"})

}