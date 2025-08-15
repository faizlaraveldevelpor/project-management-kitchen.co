import { cookieCheck } from "@/Config/Cookie compare"
import { BoardModel } from "@/models/BoardModel"
import { NextResponse } from "next/server"
export async function POST(req) {
     let form=await req.formData()
        if (!form.get("boardId")) {
            return NextResponse.json({success:false,"message":"board Id not found"})
        }
        let cookieCompare=await cookieCheck()
             if (cookieCompare=="your are not login") {
                   return NextResponse.json({success:false,"message":"your are not login"})
             }
             if (!form.get("name")) {
                 return NextResponse.json({success:false,"message":"enter your name"})
             }
             let find_board=await BoardModel.findById(form.get("boardId"))
             console.log(find_board.admin);
             
             if (find_board.admin.toString()!==cookieCompare.id) {
                return NextResponse.json({success:false,"message":"This is not your board"})
             }
             await BoardModel.findByIdAndUpdate(form.get("boardId"),{name:form.get("name")},{new:true})
             return NextResponse.json({success:true,"message":"Board name change successfully"})
            }