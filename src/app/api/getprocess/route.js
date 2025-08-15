import { DB } from "@/Config/DB"
import { BoardProcessModel } from "@/models/BoardProcess";

const { NextResponse } = require("next/server")

export async function POST(req) {
    let Boardid=await req.formData()
    console.log(Boardid.get("boardId"));
    
    if (!Boardid.get("boardId")) {
        return NextResponse.json({success:false,"message":"board Id not found"})
    }
    await DB()
    let findTodos=await BoardProcessModel.find({boardId:Boardid.get("boardId")})
    console.log(findTodos);
    
     return NextResponse.json({success:true,"message":"todos get",findTodos})
}