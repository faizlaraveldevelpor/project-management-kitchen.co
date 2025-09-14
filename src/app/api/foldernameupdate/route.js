import { childFolderModel } from "@/models/childfolders"
import { FolderModel } from "@/models/folder"
import { NextResponse } from "next/server"

export async function PUT(req) {
    let form=await req.formData()
    if (!form.get("name")) {
        return NextResponse.json({success:false,"message":"enter your folder name"})
    }
    if (!form.get("ID")) {
        return NextResponse.json({success:false,"message":"enter your folder ID"})
    }
  let checkFolderOrChild=  await FolderModel.findById(form.get("ID"))
   if (checkFolderOrChild!==null) {
    await FolderModel.findByIdAndUpdate(form.get("ID"),{name:form.get("name")})
     return NextResponse.json({success:true,"message":"folder Update successfully"})
   }
   await childFolderModel.findByIdAndUpdate(form.get("ID"),{name:form.get("name")})
        return NextResponse.json({success:true,"message":"folder Update successfully"})
    
}