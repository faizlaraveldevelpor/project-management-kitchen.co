import { cookieCheck } from "@/Config/Cookie compare";
import { docomentFilter } from "@/Config/filter";
import { NextResponse } from "next/server";

export async function POST(req) {
       let form=await req.formData()
    
    
         let cookieCompare=await cookieCheck()
         if (cookieCompare=="your are not login") {
               return NextResponse.json({success:false,"message":"your are not login"})
         }
       
        
            
        
           let docoment=await docomentFilter.filtersDocoment(form,cookieCompare)  
              console.log(docoment);
              
    return NextResponse.json({success:false,"message":"docoment get",docoment})
}