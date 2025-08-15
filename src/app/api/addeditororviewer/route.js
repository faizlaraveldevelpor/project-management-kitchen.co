import { cookieCheck } from "@/Config/Cookie compare"
import { BoardModel } from "@/models/BoardModel"
import { UserModel } from "@/models/UserModel"
import { WorkspaceModel } from "@/models/WorkspaceModel"
import { NextResponse } from "next/server"

export async function PUT(req) {
    let formData=await req.formData()
    console.log(formData);
    
    if (!formData.get("role")) {
       return NextResponse.json({sucess:false,"message":"role not selected"})
    }
    if (!formData.get("bordId")) {
       return NextResponse.json({sucess:false,"message":"board id not define"})
    }
    if (!formData.get("UserEmail")) {
       return NextResponse.json({sucess:false,"message":"board id not define"})
    }
    
 let cookieCompare=await cookieCheck()
 if (cookieCompare=="your are not login") {
       return NextResponse.json({success:false,"message":"your are not login"})
 }
  let find_board=await BoardModel.findById(formData.get("bordId"))
 let findUser=await UserModel.findOne({email:formData.get("UserEmail")})
     if (find_board?.admin.toString()==cookieCompare.id?.toString()) {
        if (formData.get("role")=="Editor") {
         console.log("faiz");
         
            await find_board.editor.push(findUser?._id)
                    await WorkspaceModel.findOneAndUpdate({creater:findUser?._id},{$push:{someOneAddedYou:formData.get("bordId")}},{new:true})

        }
        if (formData.get("role")=="Viewer") {
            await find_board.viewer.push(findUser?._id)
                    await WorkspaceModel.findOneAndUpdate({creater:findUser?._id},{$push:{someOneAddedYou:formData.get("bordId")}},{new:true})

        }
    }
 
 find_board.save({validateBeforeSave:false})
 return NextResponse.json({success:true,"message":"User add in board"})
}