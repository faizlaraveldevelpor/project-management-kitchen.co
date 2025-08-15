"use client"
import { Input } from '@/components/ui/input'
import Sidebar  from '../components/Sidebar'
import React, { useEffect } from 'react'
import RigthSideHomePage from '@/components/RigthSideHomePage'
import { useSelector } from 'react-redux'
import { File } from 'lucide-react'
import { useGetBoardMutation, useLoginUserMutation, useLogoutUserMutation, useRecentItemsQuery } from '@/Config/redux/api'
import { useRouter } from 'next/navigation'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from "@/components/ui/button"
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
import moment from 'moment'
function page() {
    let router=useRouter()
   let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
     let Rigth_Side_home_Page_ToggleUseslector=useSelector((state)=>state?.ToggleSlice?.Rigth_Side_home_Page_Toggle_Initial_State)
   
  
   
  //  let [GetBoardApiFnc,{data}]= useGetBoardMutation()
   let {data}=useRecentItemsQuery()
   let form=new FormData()
    form.append("id",LoginUser?.
workSpace?.
workSpace
?._id)
//   useEffect(()=>{
    
// GetBoardApiFnc(form)
//   },[LoginUser?.
// workSpace?.
// workSpace?._id])

 let [logoutApiFnc,{data:LogoutData}]=useLogoutUserMutation()

  return (
    <div className='bg-[#F8F6F4] py-4 h-screen pl-4 pb-10 '>
    <div className=' flex   justify-center w-full '>
        <span className=' mr-5'>
          <Input className={`md:w-[400px] h-[30px]  `} placeholder={`search something`}/>
        </span>
        
       <DropdownMenu>
      <DropdownMenuTrigger asChild>
   <span className='cursor-pointer bg-green-500 hover:shadow hover:shadow-gray-600  text-white w-[30px] h-[30px] rounded-full flex justify-center  border '>
          <h3 className=''>F</h3>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="start">
       
        <DropdownMenuItem className={`cursor-pointer`}>
          <h3 onClick={()=>{
            logoutApiFnc(),
            router.replace("/login")
          }}>
            Logout
          </h3>
  
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    </div>
    <div className='flex gap-x-3 mt-5 '>
      <div>
        <Sidebar/>
      </div>
      <div className='bg-white w-full rounded-lg shadow-md  border flex '>
      <div className={`relative ${Rigth_Side_home_Page_ToggleUseslector==true?"block":"hidden"}`}>
      <RigthSideHomePage/>

      </div>
      <div className='w-full'>
       <div className='ml-6 mt-5'>
         <span className='flex'>
         <h3 className='w-fit px-1 text-center overflow-hidden h-[20px] cursor-pointer text-[13px] hover:bg-gray-100 '>{LoginUser?.workSpace?.workSpace?.name}</h3>
         <h3 className='mx-3 overflow-hidden h-[30px] text-[13px]'>/</h3>
         <h3 className='w-fit px-1 overflow-hidden h-[20px] cursor-pointer text-[13px] hover:bg-gray-100'>{LoginUser?.workSpace?.name}</h3>
        </span>
       </div>
       <div className='md:ml-32 ml-6 mt-5 2xl:flex 2xl:flex-col 2xl:items-center 2xl:w-full '>
        <span className='flex text-[35px] items-center'>
          <span>👋</span>
          <span className='flex gap-x-1 '>
            <h2 className='font-semibold '>Welcome,</h2>
            <h2 className='font-semibold'>{LoginUser?.workSpace?.name}!</h2>
          </span>
        </span>
        <Table className={`mt-10`}>
           <TableHeader>
        <TableRow>
          <TableHead className="">Recent Items</TableHead>
          <TableHead>Kind</TableHead>
          <TableHead>Visibility</TableHead>
          <TableHead className="">Created</TableHead>
        </TableRow>
      </TableHeader>
        {/* <div className='mt-20 flex  gap-x-32 '>
          <span className=''><h3>Recent Items</h3></span>
          <span className=''><h3>Kind</h3></span>
          <span className=''><h3>Visibility</h3></span>
          <span className=''><h3>Created</h3></span>
        </div> */}
        {/* <div className='h-[200px] overflow-y-scroll pb-10 '> */}
        {
          data?.spread?.map?.((data,i)=>{
            return(
        //       <div className='w-fit flex   gap-x-32 cursor-pointer   ' onClick={()=>router.push(`/boards/${data?._id}`)}>
              
        //       <div className=''>
        //   <div className='flex items-center gap-x-3 mt-7 '>
        //      <span><File className='size-5'/></span>
        //     <div className='w-[50px] overflow-hidden text-ellipsis h-[20px] '>
        //       <span className='text-[16px] '>{data?.name}</span>
        //       <h3 className='text-[13px]'>3 / Cards</h3>
        //     </div>
        //   </div>
        // </div>
        // <div>
        //    <h3 className='mt-7 ml-2'>Board</h3>
        // </div>
        // <div>
        //    <h3 className='mt-7'>Private</h3>
        // </div>
        // <div>
        //    <h3 className='mt-7'>June 5</h3>
        // </div>
              
        //       </div>
         <TableBody >
       
          <TableRow key={i} className={`cursor-pointer`} onClick={()=>{
            data?.kind=="board"?router.push(`/boards/${data?._id}`):router.push(`/docoment/${data?._id}`)
          }}>
            <TableCell className="font-medium">{data.name}</TableCell>
          
            <TableCell className=" cursor-pointer">{data?.kind}</TableCell>
            <TableCell className=" cursor-pointer">Private</TableCell>
            <TableCell className=" cursor-pointer">{moment(data?.createdAt).subtract().calendar()}</TableCell>
          </TableRow>
      
      </TableBody>
            )
          })
        }
        {/* </div> */}
        </Table>
       </div>
      </div>
      </div>
    </div>
    </div>
  )
}

export default page