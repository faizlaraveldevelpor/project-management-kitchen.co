import { cookieCheck } from "@/Config/Cookie compare";
import { WorkspaceModel } from "@/models/WorkspaceModel";
import { NextResponse } from "next/server";

export async function GET(req) {
   
    console.log(req.url.split("=")[1]?.split("&")[0]);
    
     let cookieCompare=await cookieCheck()
         if (cookieCompare=="your are not login") {
               return NextResponse.json({success:false,"message":"your are not login"})
         }
 
          await WorkspaceModel.findOneAndUpdate({creater:req.url.split("=")[2]},{$push:{members:req.url.split("=")[1]?.split("&")[0]}},{new:true})
   return NextResponse.json({success:true,"message":"User Add in Workspace"})
}