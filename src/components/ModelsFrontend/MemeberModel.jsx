"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useDeleteBoardmemberMutation, useGetBoardmemberMutation } from "@/Config/redux/api"
import { Content } from "@radix-ui/react-dialog"
import { Delete, Trash } from "lucide-react"
import { useSelector } from "react-redux"

export function MemeberModel({boardId}) {
      let IsediorOadmin=useSelector((state)=>state?.UserSlice?.IseditorOrAdmin_IntialState)   
  
let [BoardmemberFnc,{data:BoardmemberData}]=useGetBoardmemberMutation()
let [DeleteBoardmemberFnc,{data:DeleteBoardmemberData}]=useDeleteBoardmemberMutation()
React.useEffect(()=>{
    let form =new FormData()
    form.append("boardId",boardId)
    BoardmemberFnc(form)
},[boardId])

let DeleteBoardMemberBtn=(UserId,role)=>{
  let form=new FormData()
  form.append("UserId",UserId)
  form.append("boardId",boardId)
  form.append(role,boardId)
  DeleteBoardmemberFnc(form)
}
console.log(BoardmemberData);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="" className={`bg-white hover:bg-gray-50 in-active:bg-gray-50 `}>Open</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
         <DropdownMenuLabel>Viewer</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
            {

              BoardmemberData?.findBoard?.viewer?.length!==0?
                BoardmemberData?.findBoard?.viewer?.map((data,i)=>{
                    
                    return(
                        <>
                   
                        <div className="px-2 flex items-center gap-x-2 cursor-pointer">
                            <span className="flex">{data?.email==""?"Not Aded Any Viewer":data?.email} </span>
                            {
                              IsediorOadmin==true? <span className="" onClick={()=>DeleteBoardMemberBtn(data?._id,"viewer")}><Trash className="size-5 cursor-pointer"/></span>:""
                            }
                        </div>
                   
                        
                        </>
                    )
                }):<><h3 className="mx-2">Not Aded Any Viewer</h3></>
            }
          
         <DropdownMenuLabel className={`mt-2`}>Editor</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
            {BoardmemberData?.findBoard?.editor?.length!==0?
                BoardmemberData?.findBoard?.editor?.map((data,i)=>{
                  
                    
                    
                return(
                        <>
                   
                        <div className="px-2 flex items-center gap-x-2 cursor-pointer">
                       <span >
                        {BoardmemberData?.findBoard?.editor?.length==0?"Not Aded Any Editor":data?.email}
                       </span>
                        <span className="" onClick={()=>DeleteBoardMemberBtn(data?._id,"editor")}><Trash className="size-5 cursor-pointer"/></span>
                        </div>
                   
                        
                        </>
                    )
                }):<><h3 className="mx-2">Not Aded Any Editor</h3></>
            }
          
         
        
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
