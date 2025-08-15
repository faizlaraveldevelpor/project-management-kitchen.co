import { BoardProcessModel } from "@/models/BoardProcess";
import { BoardTodoModel } from "@/models/BoardTodo";

const { BoardTaskName } = require("@/models/BoardTask")
const { NextResponse } = require("next/server")

export async function PUT(req) {
    let Formdata=await req.formData()
    console.log(Formdata);
    
    if (!Formdata.get("id")) {
        return NextResponse.json({sucess:false,"message":"id not found"})
    }
    if (!Formdata.get("color_class")) {
        return NextResponse.json({sucess:false,"message":" color class not found"})
    }
    let AddLabels=await BoardProcessModel.findByIdAndUpdate(Formdata.get("id"),{$push:{label:Formdata.get("color_class")}},{new:true})
    return NextResponse.json({sucess:true,"message":" Add label successfully"})
}