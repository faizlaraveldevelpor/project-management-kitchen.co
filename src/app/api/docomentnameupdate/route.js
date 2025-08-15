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
    if (!form.get("name")) {
        return NextResponse.json({success:false,"message":"docoment id not found"})
    }
    console.log(form.get("docomentId"),form.get("name"));
    

       let find_docoment=await docomenrModel.findById(form.get("docomentId"))
          if (find_docoment?.creater?.toString()!==cookieCompare?.id?.toString()) {
        
            return NextResponse.json({success:true,"message":"you are not admin"})
          }
           
           await docomenrModel.findByIdAndUpdate(form.get("docomentId"),{name:form.get("name")},{new:true})



            return NextResponse.json({success:true,"message":"docoment update successfully"})

}
