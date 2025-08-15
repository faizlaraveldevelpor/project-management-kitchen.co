import { cookieCheck } from "@/Config/Cookie compare"
import { UserModel } from "@/models/UserModel"
import { WorkspaceModel } from "@/models/WorkspaceModel"
import { NextResponse } from "next/server"

export async function POST(req) {
    let Name=await req.formData()
    if (!Name.get("name")) {
        return NextResponse.json({success:false,"message":"Enter your workspace name"})
    }
 let cookieCompare=await cookieCheck()
 if (cookieCompare=="your are not login") {
       return NextResponse.json({success:false,"message":"your are not login"})
 }
   let workSpaceCreate= await WorkspaceModel.create({name:Name.get("name"),creater:cookieCompare?.id})

 await UserModel.findByIdAndUpdate(cookieCompare?.id,{workSpace:workSpaceCreate?._id},{new:true})
 

   return NextResponse.json({success:true,"message":"Workspace created successfully"})
}