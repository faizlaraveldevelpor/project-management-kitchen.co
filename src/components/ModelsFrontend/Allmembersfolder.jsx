"use client"
import React, { useEffect, useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useAddEditororViewerMutation, useAddmemberDocomentMutation, useAddmemberInFolderMutation, useDeletefolderMemberMutation, useGetBoardmemberMutation, useSendEmailForAddMemberMutation } from '@/Config/redux/api'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Delete, Ellipsis, Trash } from 'lucide-react'
import { useSelector } from 'react-redux'
function Allmembersfolder({allMembers,id}) {
           console.log(allMembers);
           
          
          
          let [DeleteMemberFolderFnc,{data}]=useDeletefolderMemberMutation()
          
          
  return (
    <div>
          <Dialog>
              
                <DialogTrigger asChild>
               
                  <div>
                    
                    <Button className={`w-[100px] h-[30px] cursor-pointer bg-white text-black border hover:text-white`} >All Members</Button>
                  </div>
                  
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>
                      <div className='flex items-center justify-between'>
                     <h3 className='py-3 font-bold'>All Members</h3>
                  
                   </div>
                    </DialogTitle>
                    
                  </DialogHeader>
                  <div>
                <div className=' '>
                  
                   {allMembers?.length>0?
                   allMembers.map((data)=>{
                    return(<div className='flex justify-between'>
                      <span>{data?.email}</span>
                      <Trash className='cursor-pointer' onClick={()=>{
                        let form=new FormData()
                        form.append("id",id)
                        form.append("email",data?.email)
                        DeleteMemberFolderFnc(form)
                      }}/>
                    </div>)
                   }):<>
                   <span>Not user added</span>
                   </>}
                    <DropdownMenu>
      <DropdownMenuTrigger asChild>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="" align="start">
        <DropdownMenuLabel>All Members</DropdownMenuLabel>
 
          
        
         
     
      
           
      
      </DropdownMenuContent>
    </DropdownMenu>

   
                    
                </div>
            </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline" >Cancel</Button>
                    </DialogClose>
                       
                  </DialogFooter>
                </DialogContent>
              
            </Dialog>
    </div>
  )
}

export default Allmembersfolder