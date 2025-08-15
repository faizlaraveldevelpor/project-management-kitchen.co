import { DB } from "@/Config/DB";
import { boardNameFilter } from "@/Config/filter";

import { BoardDoneModel } from "@/models/BoarddoneModel";
import { BoardModel } from "@/models/BoardModel";
import { NextResponse } from "next/server";

export async function POST(request) {
    let form=await request.formData()
    
    await DB()
         console.log(form.get("text"));
         

 let boardFind= await boardNameFilter.filterByMembers(form)
 


  
if (!boardFind) {
        return NextResponse.json({success:false,"message":"Board not found "})
}    
    
    return NextResponse.json({success:true,"message":"Board get",boardFind})
}