import { BoardModel } from "@/models/BoardModel"
import { NextResponse } from "next/server"

export async function POST(req) {
    let form=await req.formData()
    if (!form.get("boardId")) {
        return NextResponse.json({success:false,"message":"board id not found"})
    }
    let findBoard=await BoardModel.findById(form.get("boardId")).populate({path:"admin"}).populate({path:"viewer"}).populate({path:"editor"})
    console.log(findBoard);
    
            return NextResponse.json({success:true,"message":" get board member successfully",findBoard})

}