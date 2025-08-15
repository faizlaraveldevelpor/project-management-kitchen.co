 import { cookies } from "next/headers"

import { NextResponse } from "next/server";

 import { cookieCheck } from "@/Config/Cookie compare";

export async function POST(req) {
      let cookieCompare=await cookieCheck()
      console.log(req);
      
         if (cookieCompare=="your are not login") {
               return NextResponse.json({success:false,"message":"your are not login"})
         }
         let logout=await cookies()
         logout.delete("user")
        return NextResponse.json({success:true,"message":"logout suceessfully"})
}

