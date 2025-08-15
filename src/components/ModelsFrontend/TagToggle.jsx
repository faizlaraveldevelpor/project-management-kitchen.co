"use client"

import * as React from "react"
import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Ellipsis, EllipsisVertical } from "lucide-react"
import { useAddDoneLabelMutation, useAddLabelsMutation, useAddprocessLabelMutation, useAddTodoLabelMutation, useDeleteLabelsMutation, useDeleteProcessLabelMutation, useDeleteTodoLabelMutation, useDelteDoneLabelMutation } from "@/Config/redux/api"



export function DropdownMenuCheckboxes({id,todoId,process,done}) {
  let [labelApiFnc,{data}]=useAddLabelsMutation()
  let [deleteLabelFnc,{data:deleteLabelData}]=useDeleteLabelsMutation()
  let [AddlabelTodoFnc,{data:AddlabelTodoData}]=useAddTodoLabelMutation()
  let [DeletelabelTodoFnc,{data:DeltelabelTodoData}]=useDeleteTodoLabelMutation()
  let [AddLabelProcess_Fnc,{data:AddLaelProcessData}]=useAddprocessLabelMutation()
  let [DeleteLabelProcess_Fnc,{data:DeleteLaelProcessData}]=useDeleteProcessLabelMutation()
  let [AddLabelDone_Fnc,{data:AddLaelDoneData}]=useAddDoneLabelMutation()
  let [DeleteLabelDone_Fnc,{data:DeleteLaelDoneData}]=useDelteDoneLabelMutation()
  
const labelColors = [
  { name: "Red", class: "bg-red-500" },
  { name: "Rose", class: "bg-rose-500" },
  { name: "Pink", class: "bg-pink-500" },
  { name: "Purple", class: "bg-purple-500" },
  { name: "Indigo", class: "bg-indigo-500" },
  { name: "Blue", class: "bg-blue-500" },
  { name: "Sky Blue", class: "bg-sky-500" },
  { name: "Cyan", class: "bg-cyan-500" },
  { name: "Teal", class: "bg-teal-500" },
  { name: "Green", class: "bg-green-500" },
  { name: "Lime", class: "bg-lime-500" },
  { name: "Yellow", class: "bg-yellow-500" },
  { name: "Amber", class: "bg-amber-500" },
  { name: "Orange", class: "bg-orange-500" },
  { name: "Warm Gray", class: "bg-stone-500" },
  { name: "Cool Gray", class: "bg-gray-500" },
  { name: "Slate", class: "bg-slate-500" },
  { name: "Zinc", class: "bg-zinc-500" },
  { name: "Neutral", class: "bg-neutral-500" },
  { name: "Black", class: "bg-black" }
];


  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Ellipsis className="size-5"/>
        {/* <Button variant="outline">Open</Button> */}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {
          labelColors.map((data,i)=>{
              const [showStatusBar, setShowStatusBar] = React.useState(false)
              let AddLabelFnc=(showStatusBar,colorClass)=>{
                // ADD OR DELTE LABELS OF TASK NAME
              if (showStatusBar==false) {
                let form=new FormData()
                form.append("id",id?._id)
                form.append("color_class",colorClass)
                labelApiFnc(form)
              }else{
                let form=new FormData()
                form.append("id",id?._id)
                form.append("color_class",colorClass)
                  deleteLabelFnc(form)
              }
              // ADD OR DELETE LABEL FOR TODO
              if (showStatusBar==false) {
                let form=new FormData()
                form.append("id",todoId?._id)
                form.append("color_class",colorClass)
                AddlabelTodoFnc(form)
              }else{
                let form=new FormData()
                form.append("id",todoId?._id)
                form.append("color_class",colorClass)
                  DeletelabelTodoFnc(form)
              }
              // ADD OR DELETE LABEL FOR PROCESS
              if (showStatusBar==false) {
                let form=new FormData()
                form.append("id",process?._id)
                form.append("color_class",colorClass)
                AddLabelProcess_Fnc(form)
              }else{
                let form=new FormData()
                form.append("id",process?._id)
                form.append("color_class",colorClass)
                  DeleteLabelProcess_Fnc(form)
              }
              // ADD OR DELETE LABEL FOR DONE
              if (showStatusBar==false) {
                let form=new FormData()
                form.append("id",done?._id)
                form.append("color_class",colorClass)
                AddLabelDone_Fnc(form)
              }else{
                let form=new FormData()
                form.append("id",done?._id)
                form.append("color_class",colorClass)
                  DeleteLabelDone_Fnc(form)
              }
              }
              
              React.useEffect(()=>{
                // THIS CONDITION FOR TASK NAME
                id?.label?.forEach(element => {
                 if (data?.class==element) {
                setShowStatusBar(true)
              }
              });
              // THIS CONDITION FOR TODO
                todoId?.label?.forEach(element => {
                 if (data?.class==element) {
                setShowStatusBar(true)
              }
              });
              // THIS CONDITION FOR PROCESS
                process?.label?.forEach(element => {
                 if (data?.class==element) {
                setShowStatusBar(true)
              }
              });
              // THIS CONDITION FOR DONE
                done?.label?.forEach(element => {
                 if (data?.class==element) {
                setShowStatusBar(true)
              }
              });
               
              
              
              
              },[])
              
              
           return(
            <>
            <DropdownMenuCheckboxItem
          checked={showStatusBar}
          onCheckedChange={setShowStatusBar}
        >
          
          <h3 className={`${data?.class} w-full mx-4 cursor-pointer ${data?.class=="bg-black"?"text-white":""} text-center rounded-md flex justify-center`} onClick={()=>AddLabelFnc(showStatusBar,data?.class)
          }>
            {data?.name}
          </h3>
        </DropdownMenuCheckboxItem>
            
            </>
           )
          })
        }
        
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
