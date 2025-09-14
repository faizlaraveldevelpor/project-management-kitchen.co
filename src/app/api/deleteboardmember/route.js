import { BoardModel } from "@/models/BoardModel"
import { UserModel } from "@/models/UserModel"
import { WorkspaceModel } from "@/models/WorkspaceModel"
import { NextResponse } from "next/server"

export async function DELETE(req) {
    let form=await req.formData()
    if (!form.get("UserId")) {
         return NextResponse.json({success:false,"message":"User id Not found"})
    }
    if (!form.get("boardId")) {
         return NextResponse.json({success:false,"message":"board id Not found"})
    }
    if (form.get("editor")) {
     
       await BoardModel.findByIdAndUpdate(form.get("boardId"),{$pull:{editor:form.get("UserId")}},{new:true})
      let findBoard= await UserModel.findById(form.get("UserId"))
      
      
      await WorkspaceModel.findByIdAndUpdate(findBoard.workSpace,{$pull:{someOneAddedYou:form.get("boardId")}},{new:true})
    }
    if (form.get("viewer")) {
        await BoardModel.findByIdAndUpdate(form.get("viewer"),{$pull:{viewer:form.get("UserId")}},{new:true})
        let findBoard= await UserModel.findById(form.get("UserId"))
      await WorkspaceModel.findByIdAndUpdate(findBoard.workSpace,{$pull:{someOneAddedYou:form.get("boardId")}},{new:true})
    }
     return NextResponse.json({success:true,"message":"update member"})
}