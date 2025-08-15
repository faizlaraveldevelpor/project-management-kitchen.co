"use client"
import React, { useEffect, useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useAddEditororViewerMutation, useAddmemberDocomentMutation, useDocomentMemberDeleteMutation, useGetBoardmemberMutation, useSendEmailForAddMemberMutation } from '@/Config/redux/api'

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
function AlldocomentMember({docomentGetData,id}) {
           
          let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
          let [selectedMember,setselectedMember]=useState({
            email:"",
            role:"",
            id:""
          })
          
           let [DocomentMemberDeleteFnc,{data}]=useDocomentMemberDeleteMutation()
          
          
          console.log(docomentGetData);
          
          let useDeleteMemberBtn=(email,role)=>{
            console.log("faiz");
            
            let form=new FormData()
            form?.append("UserEmail",email)
            form?.append("DocomentId",id)
            form?.append("role",role)
            DocomentMemberDeleteFnc(form)
          }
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
                     <h3 className='py-3 font-bold'>All Member</h3>
                  
                   </div>
                    </DialogTitle>
                    
                  </DialogHeader>
                  <div>
                <div className=' '>
                   
                    
                  
                    <div className='mb-10'>
                        <span className='font-bold '>Viewer</span>
                    {
                        docomentGetData?.docoment?.viewer?.length!==0?docomentGetData?.docoment?.viewer?.map((data,i)=>{
                            return(
                                <>
                                <div className='flex justify-between mt-4'>
                                    <span>{data?.email}</span>
                                    <DialogClose>
                                    <Trash className=' cursor-pointer' onClick={()=>useDeleteMemberBtn(data?.email,"Viewer")}/>
                                     </DialogClose>   
                                </div>
                                </>
                            )
                        }):<>
                        <div>
                            <h3 className='mt-4 '>Not added viewer</h3>
                        </div>
                        
                        </>
                    }
                    
                    </div>
                    <div>
                     <span className='font-bold '>Editor</span>
                        {
                        docomentGetData?.docoment?.editor?.length!==0?docomentGetData?.docoment?.editor?.map((data,i)=>{
                            console.log(data);
                            
                            
                            return(
                                <>
                                <div className='flex justify-between mt-4'>
                                    <span>{data?.email}</span>
                                    <DialogClose>
                                    <Trash className=' cursor-pointer' onClick={()=>useDeleteMemberBtn(data?.email,"Editor")}/>
                                        </DialogClose>
                                </div>
                                </>
                            )
                        }):<>
                        
                        <div>
                            
                            <h3 className='mt-4'>Not added editor</h3>
                        </div>
                        </>
                    }
                    </div>
                </div>
            </div>
                  <DialogFooter>
                    
                       <DialogClose>
                        
                         <Button className={` my-4 cursor-pointer`}  >Close</Button>
                       </DialogClose>
                  </DialogFooter>
                </DialogContent>
              
            </Dialog>
    </div>
  )
}

export default AlldocomentMember