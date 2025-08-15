import { cookieCheck } from "@/Config/Cookie compare"
import { docomenrModel } from "@/models/DocomentModel"
import { WorkspaceModel } from "@/models/WorkspaceModel"
import { NextResponse } from "next/server"
export async function DELETE(req) {
    let cookieCompare=await cookieCheck()
     if (cookieCompare=="your are not login") {
           return NextResponse.json({success:false,"message":"your are not login"})
     }
     let form= await req.formData()
    if (!form.get("DocomentID")) {
          return NextResponse.json({success:false,"message":"id not found"})
    }
   let findDocoment= await docomenrModel.findById(form.get("DocomentID"))
   if (findDocoment.creater?.toString()!==cookieCompare?.id.toString()) {
    return NextResponse.json({success:false,"message":"you are not docoment admin"})
   }
   await docomenrModel.findByIdAndDelete(form.get("DocomentID"),{new:true})
   await WorkspaceModel.findOneAndUpdate({someOneAddedYouDocoment:form.get("DocomentID")},{$pull:{someOneAddedYouDocoment:form.get("DocomentID")}},{new:true})
   
   return NextResponse.json({success:true,"message":"docoment deleted successfully"})
}