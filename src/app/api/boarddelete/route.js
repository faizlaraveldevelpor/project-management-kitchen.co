import { cookieCheck } from "@/Config/Cookie compare"
import { BoardDoneModel } from "@/models/BoarddoneModel"
import { BoardModel } from "@/models/BoardModel"
import { BoardProcessModel } from "@/models/BoardProcess"
import { BoardTaskName } from "@/models/BoardTask"
import { BoardTodoModel } from "@/models/BoardTodo"
import { WorkspaceModel } from "@/models/WorkspaceModel"
import { NextResponse } from "next/server"

export async function DELETE(req) {
    let form=await req.formData()
    if (!form.get("boardId")) {
        return NextResponse.json({success:false,"message":"board Id not found"})
    }
    let cookieCompare=await cookieCheck()
         if (cookieCompare=="your are not login") {
               return NextResponse.json({success:false,"message":"your are not login"})
         }
         let find_board=await BoardModel.findById(form.get("boardId"))
         console.log(find_board.admin);
         
         if (find_board.admin.toString()!==cookieCompare.id) {
            return NextResponse.json({success:false,"message":"This is not your board"})
         }
         find_board.boardTaskname.forEach(async(data)=>{
            await BoardTaskName.findByIdAndDelete(data)
            
         })
         find_board.boardTodo.forEach(async(data)=>{
            await BoardTodoModel.findByIdAndDelete(data)
            
         })
         find_board.boardProcess.forEach(async(data)=>{
            await BoardProcessModel.findByIdAndDelete(data)
            
         })
         find_board.boardDone.forEach(async(data)=>{
            await BoardDoneModel.findByIdAndDelete(data)
            
         })
         await WorkspaceModel.findOneAndUpdate({someOneAddedYou:form.get("boardId")},{$pull:{someOneAddedYou:form.get("boardId")}},{new:true})
         await BoardModel.findByIdAndDelete(form.get("boardId"))
         
         
         find_board.save({validateBeforeSave:false})
         NextResponse.json({success:true,"message":"Board delete successfully"})
}