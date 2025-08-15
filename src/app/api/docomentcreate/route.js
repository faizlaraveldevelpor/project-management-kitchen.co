import { cookieCheck } from "@/Config/Cookie compare"
import { docomenrModel } from "@/models/DocomentModel"
import { NextResponse } from "next/server"
export async function POST(req) {
    let form=await req.formData()
    let cookieCompare=await cookieCheck()
     if (cookieCompare=="your are not login") {
           return NextResponse.json({success:false,"message":"your are not login"})
     }
    if (!form.get("name")) {
        return NextResponse.json({success:false,"message":"enter your name"})
    }
    let createDocoment=await docomenrModel.create({name:form.get("name"),creater:cookieCompare?.id})
   return NextResponse.json({success:true,"message":"docoment created successfully",createDocoment})
}