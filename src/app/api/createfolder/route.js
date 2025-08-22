import { cookieCheck } from "@/Config/Cookie compare"
import { childFolderModel } from "@/models/childfolders"
import { FolderModel } from "@/models/folder"
import { NextResponse } from "next/server"

export async function POST(req) {
    let form=await req.formData()
    console.log(form);
     let cookieCompare=await cookieCheck()
     if (cookieCompare=="your are not login") {
           return NextResponse.json({success:false,"message":"your are not login"})
     }
     
    if (!form.get("name")) {
        return NextResponse.json({success:false,"message":"enter your folder name"})
    }
    
    
   
    if (form.get("id")!=="undefined") {
      
            let folder= await childFolderModel.create({name:form.get("name"),creater:cookieCompare.id,subparent:form.get("id"),parent:form.get("parentFolderID")})
        await FolderModel.findByIdAndUpdate(form.get("id"),{$push:{child:folder?._id}},{new:true})
        await childFolderModel.findByIdAndUpdate(form.get("id"),{$push:{child:folder?._id}},{new:true})
             return NextResponse.json({success:false,"message":"folder created successfully"})
    }
    let folder= await FolderModel.create({name:form.get("name"),creater:cookieCompare.id})
    
    
    return NextResponse.json({success:false,"message":"folder created successfully"})
}