"use client"
import React, { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useSendEmailForAddMemberMutation } from '@/Config/redux/api'

function AddMemberModel() {
    let [SendEmailForAddMemmberFnc,{data:SendEmailForAddMemmber}]=useSendEmailForAddMemberMutation()
    let [email,setEmail]=useState("")
    let form=new FormData()
    form.append("email",email)
  return (
       <Dialog>
      <form>
        <DialogTrigger asChild>
       
          <div>
            
             <span className='text-[13px] font-semibold' >Add Members</span>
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
             Enter email and role to invite a user to this board.
            </DialogDescription>
          </DialogHeader>
          <div>
        <div className=' '>
           
            <h4 className='text-[14px] my-2 font-semibold'>Enter Email</h4>
            <Input type={`text`} className={`mb-5`} placeholder={`Type here`} onChange={(e)=>setEmail(e.target.value)}/>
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
                    SendEmailForAddMemmberFnc(form)
                 }}>Send Confermation on Emal</Button>
               </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

export default AddMemberModel