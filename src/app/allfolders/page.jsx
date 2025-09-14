"use client"
import { Input } from '@/components/ui/input'
import Sidebar  from '../../components/Sidebar'
import React, { useEffect } from 'react'
import RigthSideHomePage from '@/components/RigthSideHomePage'
import { useSelector } from 'react-redux'
import { Container, File } from 'lucide-react'
import { useGetBoardMutation, useGetfoldersQuery, useLoginUserMutation, useLogoutUserMutation, useRecentItemsQuery } from '@/Config/redux/api'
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
import Link from 'next/link'
function page() {
    let router=useRouter()
   let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
     let Rigth_Side_home_Page_ToggleUseslector=useSelector((state)=>state?.ToggleSlice?.Rigth_Side_home_Page_Toggle_Initial_State)
   
  
   
  //  let [GetBoardApiFnc,{data}]= useGetBoardMutation()
   let {data}=useGetfoldersQuery()
console.log(data
  
);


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
      <div className='bg-white w-full rounded-lg shadow-md  border flex pb-5'>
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
       
      <div className='md:ml-32 ml-6 mt-5 flex flex-wrap gap-x-3 gap-y-6   '>
      
        {
          data?.folder?.map((data,i)=>{
          
            
            return(
              <Link href={`/singlefolder/${data?._id+"-"+data?._id?.toString()}`}>
              <div className='cursor-pointer border w-fit px-10 flex justify-center items-center hover:scale-[1.1] hover:duration-300 not-hover:duration-300 hover:shadow-yellow-600 h-[90px] rounded-lg  shadow-sm'>
            
              <span className='flex flex-col gap-y-1 font-semibold '>
                <Container className='size-8 text-yellow-500'/>
                <p>{data?.name}</p>
              </span>
            
              </div>
              </Link>
            )
          })
        }
       
       </div>
      </div>
      </div>
    </div>
    </div>
  )
}

export default page