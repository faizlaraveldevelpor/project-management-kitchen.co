"use client"
import React, { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useCreatedocomentMutation, useCreatefolderMutation, useSendEmailForAddMemberMutation } from '@/Config/redux/api'
import * as DialogPrimitive from "@radix-ui/react-dialog"
function CreateFolder({id,parentFolderID}) {

    let [createFolderFnc,{data:createFolderData}]=useCreatefolderMutation()
    let [name,setname]=useState("")
    
  return (
       <Dialog>
      <form>
        <DialogTrigger asChild>
       
          <div>
            
             <span className='text-[13px] font-semibold ' >Create Folder</span>
          </div>
          
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              <div className='flex items-center justify-between'>
             <h3 className='py-3 font-bold '>Create Folder</h3>
          
           </div>
            </DialogTitle>
           
          </DialogHeader>
          <div>
        <div className=' '>
           
            <h4 className='text-[14px] my-2 font-semibold'>Enter Your Folder name</h4>
           
            <Input type={`text`} className={`mb-5`} placeholder={`Type here`} onChange={(e)=>setname(e.target.value)} />
            <div className='flex justify-end'>
            </div>
        </div>
    </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
               <DialogClose>
                
                 <Button className={` mb-4 cursor-pointer`} onClick={()=>{
                  let form=new FormData()
                  form.append("name",name)
                  form?.append("id",id)
                  form?.append("parentFolderID",parentFolderID)
                    createFolderFnc(form)
                 }}>Create</Button>
               </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

export default CreateFolder