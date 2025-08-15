import { cookieCheck } from "@/Config/Cookie compare"
import { docomenrModel } from "@/models/DocomentModel"
import { NextResponse } from "next/server"
 

export async function PUT(req) {
    
    let form=await req.formData()
    // console.log((JSON.parse(form.get("content"))));
      let cookieCompare=await cookieCheck()
     if (cookieCompare=="your are not login") {
           return NextResponse.json({success:false,"message":"your are not login"})
     }
    if (!form.get("docomentId")) {
        return NextResponse.json({success:false,"message":"docoment id not found"})
    }
    if (!form.get("content")) {
         return NextResponse.json({success:false,"message":"docoment content not found"})
    }
   

       let find_docoment=await docomenrModel.findById(form.get("docomentId"))
          if (find_docoment?.creater?.toString()==cookieCompare?.id?.toString()) {
            console.log("admin");
            
           await docomenrModel.findByIdAndUpdate(form.get("docomentId"),{content:JSON.parse(form.get("content"))},{new:true})
          }
          let checkEditor=find_docoment?.editor.some((data)=>data?.toString()==cookieCompare?.id?.toString())
          console.log(checkEditor);
          
            if (checkEditor==true) {
              console.log("editor");
              
              await docomenrModel.findByIdAndUpdate(form.get("docomentId"),{content:JSON.parse(form.get("content"))},{new:true})
            } 



            return NextResponse.json({success:true,"message":"docoment update successfully"})

}
