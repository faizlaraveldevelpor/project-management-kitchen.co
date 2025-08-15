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

export async function PUT(req) {
    let formData=await req.formData()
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
   let tasknameFind= await BoardDoneModel.findById(formData.get("tasknameID"))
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
    let User_Aded_Inboard_Check=workSpacefind.someOneAddedYou.find((data)=>data?._id?.toString()==formData.get("boardID").toString())
       let editorCheck_Is_Add= await (await BoardModel.findById(User_Aded_Inboard_Check)).editor.find((data)=>data?._id?.toString()==cookieCompare?.id?.toString())
        
        
        if (!find_board ) {
         NextResponse.json({success:false,"message":"this board is not your"})
        }
        if ( !editorCheck_Is_Add) {
        return NextResponse.json({success:false,"message":"this board is not your"})
        }
    if (formData.get("text")) {
    await BoardDoneModel.findByIdAndUpdate(formData.get("tasknameID"),{text:formData.get("text")},{new:true})
    return NextResponse.json({success:true,"message":"text change"})
    }
    if (formData.get("dueDate")) {
    await BoardDoneModel.findByIdAndUpdate(formData.get("tasknameID"),{dueDate:formData.get("dueDate")},{new:true})
    return NextResponse.json({success:true,"message":"due Date change"})
    }
    if (formData.get("assign")) {
    await BoardDoneModel.findByIdAndUpdate(formData.get("tasknameID"),{assign:formData.get("assign")},{new:true})
    return NextResponse.json({success:false,"message":"assign change"})
    }
    return NextResponse.json({success:true,"message":"update"})

}