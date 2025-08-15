import { cookieCheck } from "@/Config/Cookie compare";
import { WorkspaceModel } from "@/models/WorkspaceModel";
import { NextResponse } from "next/server";

export async function GET(req) {
   
    console.log(req.url.split("=")[1]);
    
     let cookieCompare=await cookieCheck()
         if (cookieCompare=="your are not login") {
               return NextResponse.json({success:false,"message":"your are not login"})
         }
           let findWorkSpace=await WorkspaceModel.findOneAndUpdate({creater:cookieCheck?.id},{$push:{members:req.url.split("=")[1]}},{new:true})
   return NextResponse.json({success:true,"message":"User Add in Workspace"})
}