import { childFolderModel } from "@/models/childfolders"
import { FolderModel } from "@/models/folder"
import { NextResponse } from "next/server"

export async function POST(req) {
    
    let form=await req.formData()
    console.log(form.get("parentFolderID"));
    if (!form.get("id")) {
        return NextResponse.json({success:false,"message":"id not found"})
    }
    
    
    
     let folder=await FolderModel.findById(form.get("id")).populate({path:"child"}).populate({path:"boards"}).populate({path:"docoments"}).populate({path:"member"})
     if (folder==null) {
        let folder=await childFolderModel.findById(form.get("id")).populate({path:"child"}).populate({path:"boards"}).populate({path:"docoments"}).populate({path:"member"})
        return NextResponse.json({success:true,"message":"id not found",folder})
     }
     
     
     return NextResponse.json({success:false,"message":"folder get",folder})
}