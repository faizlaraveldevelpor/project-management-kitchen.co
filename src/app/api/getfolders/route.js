import { cookieCheck } from "@/Config/Cookie compare"
import { childFolderModel } from "@/models/childfolders"
import { FolderModel } from "@/models/folder"
import { NextResponse } from "next/server"
  import { ObjectId } from "mongodb";
export async function GET(req) {
    let cookieCompare=await cookieCheck()
    if (cookieCompare=="your are not login") {
          return NextResponse.json({success:false,"message":"your are not login"})
    }
    let populatedFolders
  var folder=  await FolderModel.find({creater:cookieCompare?.id})



  
  
      return NextResponse.json({success:true,"message":"folder get",folder})
}