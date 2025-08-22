"use client"
import React, { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useCreatedocomentMutation, useSendEmailForAddMemberMutation } from '@/Config/redux/api'

function CreateDocomentModel({folderID}) {
  let [CreateDocomentFnc,{data}]=useCreatedocomentMutation()
    let [SendEmailForAddMemmberFnc,{data:SendEmailForAddMemmber}]=useSendEmailForAddMemberMutation()
    let [name,setname]=useState("")
    
  return (
       <Dialog>
      <form>
        <DialogTrigger asChild>
       
          <div>
            
             <span className='text-[13px] font-semibold' >Create Docoment</span>
          </div>
          
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              <div className='flex items-center justify-between'>
             <h3 className='py-3 font-bold'>Create Docoment</h3>
          
           </div>
            </DialogTitle>
            <DialogDescription>
This dialog allows the user to enter the name of a new document to be created. It provides a simple and focused interface for quickly initializing a document with just a title.            </DialogDescription>
          </DialogHeader>
          <div>
        <div className=' '>
           
            <h4 className='text-[14px] my-2 font-semibold'>Enter Your Docoment name</h4>
            <Input type={`text`} className={`mb-5`} placeholder={`Type here`} onChange={(e)=>setname(e.target.value)}/>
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
                  form.append("folderID",folderID)
                    CreateDocomentFnc(form)
                 }}>Create</Button>
               </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

export default CreateDocomentModel