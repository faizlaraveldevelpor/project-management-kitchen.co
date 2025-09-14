import { DB } from "@/Config/DB"
import { BoardModel } from "@/models/BoardModel"
import { childFolderModel } from "@/models/childfolders"
import { docomenrModel } from "@/models/DocomentModel"
import { FolderModel } from "@/models/folder"
import { WorkspaceModel } from "@/models/WorkspaceModel"
import { NextResponse } from "next/server"

export async function DELETE(req) {
    let form=await req.formData()
    let childFolderID=[]
    let DocomentsID=[]
    let BoardID=[]
    
   
    // child folder delete
    let ChildIDFindFnc=async()=>{
     
        
        
        
    
         let copy=[...childFolderID]
       
      
       let checkSubParentIsExist= await childFolderModel?.find({subparent:{$in:copy}})
   await BoardModel.deleteMany({_id:{$in:BoardID}})
        await docomenrModel.deleteMany({_id:{$in:DocomentsID}})
let deleteFolder=await childFolderModel.deleteMany({_id:{$in:childFolderID}})
await FolderModel.findOneAndUpdate({child:{$in:childFolderID}},{$pull:{child:{$in:childFolderID}}},{new:true})
childFolderID=[]


 

      
      
       
      
   
     
    if ( checkSubParentIsExist?.length>0) {

       
     
   
       
        
        for (let i = 0; i <  checkSubParentIsExist.length; i++) {
      
        
        childFolderID.push(checkSubParentIsExist[i]?._id?.toString())
        
        checkSubParentIsExist[i]?.boards?.map((data)=>{
        BoardID.push(data)
        })
        checkSubParentIsExist[i]?.docoments?.map((data)=>{
        DocomentsID.push(data)
        })
        
     
        }
       
      
      
            return  ChildIDFindFnc()
        
      
    }else{
        
        
        
        
        return NextResponse.json({success:false,"message":"id not found sub parent"})
    }
    
    }
    if (form?.get("childID")) {
      await DB()
     
    let parentCheck= await FolderModel.findOne({_id:form?.get("childID")})
    
    if (parentCheck!==null) {
        
        
    
        let findBoardAndDocoments=await childFolderModel.find({parent:form?.get("childID")})
       findBoardAndDocoments.forEach(data => {
        data?.boards?.map((data)=>{
         BoardID.push(data)
         
        })
        data?.docoments?.map((data)=>{
         DocomentsID.push(data)
         
        })
        
       });
        parentCheck.boards.map((data)=>{
          BoardID.push(data)
        })
        parentCheck.docoments.map((data)=>{
          DocomentsID.push(data)
        })

        await BoardModel.deleteMany({_id:{$in:BoardID}})
        await docomenrModel.deleteMany({_id:{$in:DocomentsID}})
        
         let deleteFolder=await FolderModel.deleteOne({_id:parentCheck?._id})
         
     
        await childFolderModel.deleteMany({parent:form?.get("childID")})
      return NextResponse.json({success:true,"message":"folder delete successfully"})
    }else{
   
        let findChild=await childFolderModel.findById(form?.get("childID"))
      
      
        
         childFolderID?.push(findChild?._id?.toString())
         findChild.boards?.map((data)=>{
           BoardID.push(data)
         })
         findChild.docoments?.map((data)=>{
           DocomentsID.push(data)
         })
         
      return ChildIDFindFnc()
    }
      
    
    }
   
   
    return NextResponse.json({success:true,"message":"id delete"})
    
}