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
import { Delete, Ellipsis } from "lucide-react"
import { useSelector } from "react-redux"

export function BoardFeatureModel({Deletetasks,data,BoardmemberData}) {
//   let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
//   let checkIsEditor=BoardmemberData?.findBoard?.editor?.filter((data)=>data?._id==LoginUser?.workSpace?._id)
//   console.log(checkIsEditor);
  
// if (!checkIsEditor?.length>0 && BoardmemberData?.findBoard?.admin?._id!==LoginUser?.workSpace?._id) {
//   return null
// }
const [position, setPosition] = React.useState("bottom")
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
       <Ellipsis />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup  >
          <DropdownMenuRadioItem value="" onClick={()=>Deletetasks(data)}><Delete/>Delete</DropdownMenuRadioItem>
          
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
