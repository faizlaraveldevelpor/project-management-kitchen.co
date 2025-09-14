import { cookieCheck } from "@/Config/Cookie compare";
import { DB } from "@/Config/DB";
import { BoardDoneModel } from "@/models/BoarddoneModel";
import { BoardProcessModel } from "@/models/BoardProcess";
import { BoardTaskName } from "@/models/BoardTask";
import { BoardTodoModel } from "@/models/BoardTodo";
import { childFolderModel } from "@/models/childfolders";
import { FolderModel } from "@/models/folder";
import { UserModel } from "@/models/UserModel";
import { WorkspaceModel } from "@/models/WorkspaceModel";
import { NextResponse } from "next/server";

export async function GET(request) {
  
  let Cookie= await cookieCheck()
   if (Cookie=="your are not login") {
         return NextResponse.json({success:false,"message":"your are not login"})
   }
  await DB()
 let workSpace= await UserModel.findById(Cookie?.id).populate({
  path:"workSpace",
  populate:{
    path:"members"
  },

 }).select("-password").populate({
  path:"workSpace",
  populate:{
    path:"someOneAddedYou",
    populate: [
  { path: "boardTaskname" },
  { path: "admin" },
  { path: "boardTodo" },
  { path: "boardProcess" },
  { path: "boardDone" },
]

}
 }).populate({
  path:"workSpace",
  populate:{
    path:"someOneAddedYouDocoment",
    populate: [
  { path: "creater" },
  { path: "editor" },
  { path: "viewer" },

]
  },
 

 }).populate({
  path:"workSpace",
  populate:{
path:"someOneAddedYouFolder",
  }
    
//  
  })
  return NextResponse.json({success:true,"message":"workspace get",workSpace})
}