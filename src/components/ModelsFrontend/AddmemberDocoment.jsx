"use client"
import React, { useEffect, useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useAddEditororViewerMutation, useAddmemberDocomentMutation, useGetBoardmemberMutation, useSendEmailForAddMemberMutation } from '@/Config/redux/api'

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
import { Delete, Ellipsis } from 'lucide-react'
import { useSelector } from 'react-redux'
function AddmemberDocoment({id}) {
           
          let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
          let [selectedMember,setselectedMember]=useState({
            user:"",
            role:""
          })
          let [AddmemberDocomentFnc,{data}]=useAddmemberDocomentMutation()

          let Submitbtn=()=>{
            let form=new FormData()
           form.append("role",selectedMember?.role)
            form.append("UserEmail",selectedMember?.user?.email)
            form.append("DocomentId",id)
            AddmemberDocomentFnc(form)
            setselectedMember("")
          }
          
          
          
  return (
    <div>
          <Dialog>
              
                <DialogTrigger asChild>
               
                  <div>
                    
                    <Button className={`w-[100px] h-[30px] cursor-pointer bg-white text-black border hover:text-white`} >Add Members</Button>
                  </div>
                  
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>
                      <div className='flex items-center justify-between'>
                     <h3 className='py-3 font-bold'>Add Member</h3>
                  
                   </div>
                    </DialogTitle>
                    <DialogDescription>
                     Enter email and role to invite a user to this Docoment.
                    </DialogDescription>
                  </DialogHeader>
                  <div>
                <div className=' '>
                   
                    <h4 className='text-[14px] my-2 font-semibold '>Enter Email</h4>
                    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Input value={selectedMember.user?.name} />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="" align="start">
        <DropdownMenuLabel>Members</DropdownMenuLabel>
 
       {
           LoginUser?.workSpace?.workSpace?.members?.map((data,i)=>{
            return(
                <>
                
                <DropdownMenuItem className={``}>
         <div onClick={()=>setselectedMember((perv)=>({...perv,user:data}))}>
            <h3 className='font-bold'>{data?.name}</h3>
           <span className='flex text-[13px] gap-x-2 text-gray-700'>
            <p>Member</p>
            <p >{data?.email}</p>
           
           </span>
         </div>
           
          </DropdownMenuItem>
                
                </>
            )
           })
       }
          
        
         
     
      
           
      
      </DropdownMenuContent>
    </DropdownMenu>
    <h4 className='text-[14px] my-2 font-semibold '>Chose Role</h4>
                    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Input value={selectedMember.role}/>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="" align="start">
        <DropdownMenuLabel>Members</DropdownMenuLabel>
   
                        <DropdownMenuItem className={``}>
         <div >
            {/* <h3 className='font-bold'>{data?.name}</h3> */}
            <p className='font-bold hover:bg-gray-300 px-5 cursor-pointer' onClick={()=>setselectedMember((perv)=>({...perv,role:"Editor"}))}>Editor</p>
            <p className='font-bold hover:bg-gray-300 px-5 cursor-pointer' onClick={()=>setselectedMember((perv)=>({...perv,role:"Viewer"}))}>Viewer</p>
           {/* <span className='flex text-[13px] gap-x-2 text-gray-700'>
            
            
           </span> */}
         </div>
           
          </DropdownMenuItem>
      
      </DropdownMenuContent>
    </DropdownMenu>
                    <div className='flex justify-end'>
                    </div>
                </div>
            </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline" >Cancel</Button>
                    </DialogClose>
                       <DialogClose>
                        
                         <Button className={` mb-4 cursor-pointer`}  onClick={()=>Submitbtn()}>Add</Button>
                       </DialogClose>
                  </DialogFooter>
                </DialogContent>
              
            </Dialog>
    </div>
  )
}

export default AddmemberDocoment