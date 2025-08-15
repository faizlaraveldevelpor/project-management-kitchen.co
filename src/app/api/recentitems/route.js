import { cookieCheck } from "@/Config/Cookie compare"
import { BoardModel } from "@/models/BoardModel"
import { docomenrModel } from "@/models/DocomentModel"
import { NextResponse } from "next/server"

export async function GET(req) {
    let cookieCompare=await cookieCheck()
             if (cookieCompare=="your are not login") {
                   return NextResponse.json({success:false,"message":"your are not login"})
             }
             let findBoards=await BoardModel.find({admin:cookieCompare?.id}).sort({createdAt:-1}).limit(10)
             let find=await docomenrModel.find({creater:cookieCompare?.id}).sort({createdAt:-1}).limit(10)
             let spread=[...findBoards,...find]
             spread.sort((a,b)=>new Date(b.createdAt)- new Date(a.createdAt))

            return NextResponse.json({success:true,"message":"recent items get",spread})

}