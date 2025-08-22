import { cookieCheck } from "@/Config/Cookie compare";
import { BoardModel } from "@/models/BoardModel"
import { childFolderModel } from "@/models/childfolders";
import { FolderModel } from "@/models/folder";
import { UserModel } from "@/models/UserModel";
import { WorkspaceModel } from "@/models/WorkspaceModel"
import { NextResponse } from "next/server"

export async function POST(req) {
    let FormData=await req.formData()
    console.log(FormData);
     let cookieCompare=await cookieCheck()
     if (cookieCompare=="your are not login") {
           return NextResponse.json({success:false,"message":"your are not login"})
     }
    
     
    if (!FormData.get("name")) {
        return NextResponse.json({success:false,"message":"Enter your Board name"})
    }
    if (!FormData.get("workspaceid")) {
        return NextResponse.json({success:false,"message":"WorkSpace id not found"})
    }
    console.log(FormData);
    
       let WorkSpaceFind= await WorkspaceModel.findById(FormData.get("workspaceid"))
       console.log(WorkSpaceFind);
       
       if (WorkSpaceFind==null) {
        return NextResponse.json({success:false,"message":"WorkSpace not found"})
       }
    let createBoard=await BoardModel.create({name:FormData.get("name"),workSpaceId:WorkSpaceFind?._id,admin:cookieCompare?.id,editor:[],viewer:[]})
    if (FormData.get("folderID")) {
        await FolderModel.findByIdAndUpdate(FormData.get("folderID"),{$push:{boards:createBoard?._id}},{new:true})
        await childFolderModel.findByIdAndUpdate(FormData.get("folderID"),{$push:{boards:createBoard?._id}},{new:true})
    }
   let WorkSpaceFind_Update= await WorkspaceModel.findByIdAndUpdate(FormData.get("workspaceid"),{$push:{boards:createBoard?._id}},{new:true})
   
 

    return NextResponse.json({success:true,"message":"Board create successfully"})
}