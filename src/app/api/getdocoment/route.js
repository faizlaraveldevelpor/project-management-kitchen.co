import { cookieCheck } from "@/Config/Cookie compare"
import { docomentFilter } from "@/Config/filter"
import { docomenrModel } from "@/models/DocomentModel"
import { NextResponse } from "next/server"

export async function POST(req) {
        let form=await req.formData()

     if (!form.get("docomentID")) {
        return NextResponse.json({success:false,"message":"docoment id is not found"})

    }
              let docoment=  await docomenrModel.findById(form.get("docomentID")).populate([{path:"editor"},{path:"viewer"},,{path:"creater"},])
          return NextResponse.json({success:false,"message":"docoment get",docoment})



}