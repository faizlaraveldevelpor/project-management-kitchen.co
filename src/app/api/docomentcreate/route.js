import { cookieCheck } from "@/Config/Cookie compare"
import { childFolderModel } from "@/models/childfolders"
import { docomenrModel } from "@/models/DocomentModel"
import { FolderModel } from "@/models/folder"
import { NextResponse } from "next/server"
export async function POST(req) {
    let form=await req.formData()
    let cookieCompare=await cookieCheck()
     if (cookieCompare=="your are not login") {
           return NextResponse.json({success:false,"message":"your are not login"})
     }
    if (!form.get("name")) {
        return NextResponse.json({success:false,"message":"enter your name"})
    }
    let createDocoment=await docomenrModel.create({name:form.get("name"),creater:cookieCompare?.id})
    if (form.get("folderID")) {
         await FolderModel.findByIdAndUpdate(form.get("folderID"),{$push:{docoments:createDocoment?._id}},{new:true})
                await childFolderModel.findByIdAndUpdate(form.get("folderID"),{$push:{docoments:createDocoment?._id}},{new:true})
    }
   return NextResponse.json({success:true,"message":"docoment created successfully",createDocoment})
}