import { cookieCheck } from "@/Config/Cookie compare";
import { NextResponse } from "next/server";

const { docomenrModel } = require("@/models/DocomentModel");
const { UserModel } = require("@/models/UserModel");
const { WorkspaceModel } = require("@/models/WorkspaceModel");

export async function DELETE(req) {
      let formData=await req.formData()
        console.log(formData);
        
        if (!formData.get("role")) {
           return NextResponse.json({sucess:false,"message":"role not selected"})
        }
        if (!formData.get("DocomentId")) {
           return NextResponse.json({sucess:false,"message":"board id not define"})
        }
        if (!formData.get("UserEmail")) {
           return NextResponse.json({sucess:false,"message":"board id not define"})
        }
        
     let cookieCompare=await cookieCheck()
     if (cookieCompare=="your are not login") {
           return NextResponse.json({success:false,"message":"your are not login"})
     }
      let find_docoment=await docomenrModel.findById(formData.get("DocomentId"))
     let findUser=await UserModel.findOne({email:formData.get("UserEmail")})
         if (find_docoment?.creater.toString()==cookieCompare.id?.toString()) {
            if (formData.get("role")=="Editor") {
             
             
                await find_docoment.editor.pop(findUser?._id)
                        await WorkspaceModel.findOneAndUpdate({creater:findUser?._id},{$pull:{someOneAddedYouDocoment:formData.get("DocomentId")}},{new:true})
    
            }
            if (formData.get("role")=="Viewer") {
                await find_docoment.viewer.pop(findUser?._id)

                
                        await WorkspaceModel.findOneAndUpdate({creater:findUser?._id},{$pull:{someOneAddedYouDocoment:formData.get("DocomentId")}},{new:true})
    
            }
        }
     
     find_docoment.save({validateBeforeSave:false})
     return NextResponse.json({success:true,"message":"User delete in Document"})
    
}