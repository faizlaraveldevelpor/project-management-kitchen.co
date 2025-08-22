import { cookieCheck } from "@/Config/Cookie compare"
import { NoadMailer } from "@/Config/Noadmailer"
import { UserModel } from "@/models/UserModel"
import { NextResponse } from "next/server"

export async function POST(req) {
    let form=await req.formData()
       let cookieCompare=await cookieCheck()
         if (cookieCompare=="your are not login") {
               return NextResponse.json({success:false,"message":"your are not login"})
         }
    if (!form.get("email")) {
        return NextResponse.json({success:false,"message":"enter your email"})
    }
    let findUser=await UserModel.findOne({email:form.get("email")})
    if (findUser==null) {
       return NextResponse.json({success:false,"message":"User Not Found"}) 
    }
    let message="Click Accept button for Add in this Workspace"
   await NoadMailer(findUser?.name,message,form.get("email"),findUser?._id,cookieCompare?.id)

    return NextResponse.json({success:true,"message":"Email send successfully"})
}