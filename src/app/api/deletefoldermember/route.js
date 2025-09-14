import { cookieCheck } from "@/Config/Cookie compare"
import { childFolderModel } from "@/models/childfolders"
import { FolderModel } from "@/models/folder"
import { UserModel } from "@/models/UserModel"
import { WorkspaceModel } from "@/models/WorkspaceModel"
import { NextResponse } from "next/server"

export async function DELETE(req) {
    let form=await req.formData()
    let childfolderID=[]
    if (!form.get("id")) {
        return NextResponse.json({success:false,"message":"folder id not found"})
    }
    if (!form.get("email")) {
        return NextResponse.json({success:false,"message":"user email not found"})
    }
         let cookieCompare=await cookieCheck()
    let checkfolder=await FolderModel.findById(form.get("id"))
    let findUser=await UserModel.findOne({email:form.get("email")})
    if (checkfolder!==null) {
        // if (cookieCompare.id!==findFolder.creater.toString()) {
                
                 
        //           return NextResponse.json({success:false,"message":"your are not creater"})
        //         }
        
               await FolderModel.findByIdAndUpdate(form.get("id"),{$pull:{member:findUser?._id}},{new:true})   
             let findChilds=await childFolderModel.find({parent:checkfolder?._id})
             findChilds.forEach((data)=>{
              
              data.member.pull(findUser?._id)
              data.save({validateBeforeSave:false})
             })
             await WorkspaceModel.findByIdAndUpdate(findUser?.workSpace,{$pull:{someOneAddedYouFolder:form.get("id")}},{new:true})
    }else{
        let ChildIDFindFnc=async()=>{
                     
                      
                    
                    
                         let copy=[...childfolderID]
                       
                      
                       let checkSubParentIsExist= await childFolderModel?.find({subparent:{$in:copy}})
                       checkSubParentIsExist.forEach((data)=>{
                          data.member.pull(findUser?._id)
                          data.save({validateBeforeSave:false})
                       })
                    await WorkspaceModel.findByIdAndUpdate(findUser?.workSpace,{$pull:{someOneAddedYouFolder:{$in:childfolderID}}},{new:true})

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
                    let findChild=await childFolderModel.findById(form.get("id"))
                    
                    
                    childfolderID.push(findChild?._id)
                    await childFolderModel.findByIdAndUpdate(findChild?._id,{$pull:{member:findUser?._id}},{new:true})
                    return ChildIDFindFnc()
    }
                            return NextResponse.json({success:true,"message":"user remove from member"})


}