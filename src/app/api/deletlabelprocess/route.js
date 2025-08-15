import { BoardProcessModel } from "@/models/BoardProcess";
import { BoardTodoModel } from "@/models/BoardTodo";

const { BoardTaskName } = require("@/models/BoardTask")
const { NextResponse } = require("next/server")

export async function DELETE(req) {
    let Formdata=await req.formData()
    
    if (!Formdata.get("id")) {
        return NextResponse.json({sucess:false,"message":"id not found"})
    }
    if (!Formdata.get("color_class")) {
        return NextResponse.json({sucess:false,"message":" color class not found"})
    }
    let AddLabels=await BoardProcessModel.findByIdAndUpdate(Formdata.get("id"),{$pull:{label:Formdata.get("color_class")}},{new:true})
    return NextResponse.json({sucess:true,"message":" Add label successfully"})
}