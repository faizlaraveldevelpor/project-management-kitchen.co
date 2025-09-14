import { cookieCheck } from "@/Config/Cookie compare"
import { DB } from "@/Config/DB"
import { childFolderModel } from "@/models/childfolders"
import { FolderModel } from "@/models/folder"
import { UserModel } from "@/models/UserModel"
import { WorkspaceModel } from "@/models/WorkspaceModel"
import { NextResponse } from "next/server"

export async function POST(req) {
    let childfolderID=[]
    let form=await req.formData()
    console.log(form);
    
     if (!form.get("id")) {
        return NextResponse.json({success:false,"message":"id not found"})
     }
     if (!form.get("email")) {
        return NextResponse.json({success:false,"message":"email not found"})
     }
     let cookieCompare=await cookieCheck()
      if (cookieCompare=="your are not login") {
            return NextResponse.json({success:false,"message":"your are not login"})
      }
      await DB()
      let findFolder=await FolderModel.findById(form.get("id"))
       let findUser=await UserModel.findOne({email:form.get("email")})

      
      if (findFolder!==null) {
        
        if (cookieCompare.id!==findFolder.creater.toString()) {
        
         
          return NextResponse.json({success:false,"message":"your are not creater"})
        }
      let workspace=  await WorkspaceModel.findByIdAndUpdate(findUser?.workSpace,{$push:{someOneAddedYouFolder:form.get("id")}},{new:true})

       await FolderModel.findByIdAndUpdate(form.get("id"),{member:findUser?._id})   
     let findChilds=await childFolderModel.find({parent:findFolder?._id})
     findChilds.forEach((data)=>{
      
      data.member.push(findUser?._id)
      data.save({validateBeforeSave:false})
     })
     
      }else{
          let ChildIDFindFnc=async()=>{
             
              
            
            
                 let copy=[...childfolderID]
               
              
               let checkSubParentIsExist= await childFolderModel?.find({subparent:{$in:copy}})
               checkSubParentIsExist.forEach((data)=>{
                  data.member.push(findUser?._id)
                  data.save({validateBeforeSave:false})
               })
               childfolderID=[]
              
            if ( checkSubParentIsExist?.length>0) {
        
               
             
           
               
                
                for (let i = 0; i <  checkSubParentIsExist.length; i++) {
              
            
              
                childfolderID.push(checkSubParentIsExist[i]?._id)
                
               
                }
               
              
              
              
                    return  ChildIDFindFnc()
                 
              
            }else{
             
             
              
                
             
                
                
                return NextResponse.json({success:false,"message":"id not found sub parent"})
            }
            
            }
        //    if (cookieCompare.id!==findFolder.creater.toString()) {
        
         
        //   return NextResponse.json({success:false,"message":"your are not creater"})
        // }
                 let workspace=  await WorkspaceModel.findByIdAndUpdate(findUser?.workSpace,{$push:{someOneAddedYouFolder:form.get("id")}},{new:true})
let findChild=await childFolderModel.findById(form.get("id"))


childfolderID.push(findChild?._id)
await childFolderModel.findByIdAndUpdate(findChild?._id,{member:findUser?._id})
return ChildIDFindFnc()
   
      }
      return NextResponse.json({success:true,'message':"folder added the user"})
      
}