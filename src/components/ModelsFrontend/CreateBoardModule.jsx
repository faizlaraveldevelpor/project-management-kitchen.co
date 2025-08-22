"use client"
import React, { useEffect, useState } from 'react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useDispatch, useSelector } from 'react-redux'
import { CreateBoardFnc } from '@/Config/redux/modulsSlice'
import { useCreateBoardMutation } from '@/Config/redux/api'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"


function CreateBoardModule({folderID}) {
   let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
console.log(LoginUser);

  let [CreateBoardApiFnc,{data}]=useCreateBoardMutation()
    let dispatch=useDispatch()
    let [BoardData,setBoardData]=useState({
      name:"",
      workSpaceId:""
    })
    let CreateBoardFncbtn=()=>{
      console.log(BoardData);
      
     let Form=new FormData()
     Form.append("name",BoardData?.name)
     Form.append("workspaceid",BoardData?.workSpaceId)
     Form.append("folderID",folderID)
     CreateBoardApiFnc(Form)
    
    
      
    }
    useEffect(()=>{
       if (data?.success==true) {
      dispatch(CreateBoardFnc(false))
      setBoardData("")
     }
    },[data?.success==true])

return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
       
          <div>
            
             <span className='text-[13px] font-semibold cursor-pointer' >Create Boards</span>
          </div>
          
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              <div className='flex items-center justify-between'>
             <h3 className='py-3 font-bold'>Create Board</h3>
          
           </div>
            </DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <div>
        <div className=' '>
           
            <h4 className='text-[14px] my-2 font-semibold'>BOARD NAME</h4>
            <Input type={`text`} className={`mb-5`} placeholder={`Enter Your Board Name`} onChange={(e)=>setBoardData((perv)=>({...perv,name:e.target.value,workSpaceId:LoginUser?.workSpace?.workSpace?._id}))}/>
            <div className='flex justify-end'>
            </div>
        </div>
    </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
               <DialogClose>
                 <Button className={` mb-4 cursor-pointer`} onClick={()=>CreateBoardFncbtn()}>Done</Button>
               </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

export default CreateBoardModule












