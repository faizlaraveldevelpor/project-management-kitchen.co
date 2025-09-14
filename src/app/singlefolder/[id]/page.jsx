"use client"
import { Input } from '@/components/ui/input'
import Sidebar  from '../../../components/Sidebar'
import React, { useEffect, useState } from 'react'
import RigthSideHomePage from '@/components/RigthSideHomePage'
import { useSelector } from 'react-redux'
import { ArrowBigRight, Container, EthernetPort, File, Folder, Pen } from 'lucide-react'
import { useFolderDeleteMutation, useFolderNameUpdateMutation, useGetBoardMutation, useGetfoldersQuery, useLoginUserMutation, useLogoutUserMutation, useRecentItemsQuery, useSinglefolderMutation } from '@/Config/redux/api'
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
import CreateFolder from '@/components/ModelsFrontend/CreateFolder'
import CreateBoardModule from '@/components/ModelsFrontend/CreateBoardModule'
import CreateDocomentModel from '@/components/ModelsFrontend/CreateDocomentModel'
import AddmemberFolder from '@/components/ModelsFrontend/AddmemberFolder'
import Allmembersfolder from '@/components/ModelsFrontend/Allmembersfolder'
function page({params}) {
    let [folderNameUpdate,setfolderNameUpdate]=useState({
      Boolean:false,
      name:""
    })
  console.log(params?.id?.split("-")[1]);
  
    
    let router=useRouter()
   let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
     let Rigth_Side_home_Page_ToggleUseslector=useSelector((state)=>state?.ToggleSlice?.Rigth_Side_home_Page_Toggle_Initial_State)
   
  
   
  //  let [GetBoardApiFnc,{data}]= useGetBoardMutation()
let [SingleFolderFnc,{data}]=useSinglefolderMutation()



useEffect(()=>{
  let form=new FormData()
  form.append("id",params?.id?.split("-")[1])
  form.append("parentFolderID",params?.id?.split("-")[0])
  SingleFolderFnc(form)
},[])

let [DeleteFolderFnc,{data:DleteFolderData}]=useFolderDeleteMutation()

 let [logoutApiFnc,{data:LogoutData}]=useLogoutUserMutation()
  let [FolderNameUpdateFnc,{data:folderNameUpdateData}]=useFolderNameUpdateMutation()
  return (
    <div className='bg-[#F8F6F4] py-4 h-screen pl-4 pb-10 ' onDoubleClick={()=>setfolderNameUpdate((perv)=>({...perv,Boolean:false}))}>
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
       
      <div className='md:ml-12 ml-6 mt-5 flex flex-wrap gap-x-3 gap-y-6   '>
      
<div className='w-full'>
       <div className='ml-6 mt-5'>
        
        <div className='px-12 '>
         <div className={`flex items-center gap-x-2 cursor-pointer select-none ${folderNameUpdate.Boolean===true?"hidden":"block"}`} onClick={()=>setfolderNameUpdate((perv)=>({...perv,Boolean:true}))}>
          <Container className='size-5'/>
          <h2 >{data?.folder?.name}</h2>
         </div>
         <div className='flex gap-x-4'>
<Input placeholder={`Enter your name`} className={`${folderNameUpdate.Boolean==true?"block relative h-[35px] w-[300px]":"hidden"}`} value={folderNameUpdate.name} onChange={(e)=>setfolderNameUpdate((perv)=>({...perv,name:e.target.value}))}/>
          <Button className={`${folderNameUpdate.Boolean==true?"block abslute w-[100px] h-[35px] cursor-pointer":"hidden"}`} onClick={()=>{
            let form=new FormData()
            form.append("name",folderNameUpdate.name)
            form.append("ID",params?.id?.split("-")[1])
            FolderNameUpdateFnc(form)
            setfolderNameUpdate((perv)=>({...perv,Boolean:false}))
          }}>Done</Button>
         </div>
         
         <div className='mt-4 flex items-center gap-x-3 justify-between'>
 <div className='mt-4 flex items-center gap-x-3 '>
           <Input className={`w-[200px] h-[27px] `} placeholder={`search boards`} onChange={(e)=>setsearchText(e.target.value)} />
          <Button className={`w-[80px] cursor-pointer h-[27px] `}>Search</Button>
       
 </div>
           <div className='cursor-pointer flex gap-x-5 items-center'>
            <span className='hover:scale-[1.1] duration-300'>
<CreateDocomentModel folderID={params?.id?.split("-")[1]}/>
            </span>
            <span className='hover:scale-[1.1] duration-300'>

            <CreateBoardModule folderID={params?.id?.split("-")[1]}/>
            </span>
            <span className='hover:scale-[1.1] duration-300'>

          <CreateFolder id={params?.id?.split("-")[1]} parentFolderID={params?.id?.split("-")[0]} />
            </span>
          <Button className={`bg-white h-fit m-0 p-0 text-[13px] font-semibold mt-[4px] text-black hover:bg-white cursor-pointer shadow-none hover:scale-[1.1]`} onClick={()=>{
             
            let form=new FormData()
            form.append("childID",params?.id?.split("-")[1])
              DeleteFolderFnc(form)
             
               router.back()
          }}>Delete Folder</Button>
          <AddmemberFolder id={params?.id?.split("-")[1]}/>
          <Allmembersfolder allMembers={data?.folder?.member} id={params?.id?.split("-")[1]}/>
           </div>
         </div>
         {
      
         
              <Table className={`mt-10`}>
                      <TableHeader>
                   <TableRow>
                     <TableHead className="">Items</TableHead>
                     <TableHead>Kind</TableHead>
                     <TableHead>Visibility</TableHead>
                     <TableHead className="">Created</TableHead>
                   </TableRow>
                 </TableHeader>
        
                   {
                     data?.folder?.child?.map?.((data,i)=>{
                       return(
     
                    <TableBody >
                  
                     <TableRow key={i} className={`cursor-pointer`} onClick={()=>{
                      //  data?.kind=="board"?router.push(`/singlefolder/${data?.subparent}`):router.push(`/docoment/${data?._id}`)
                        router.push(`/singlefolder/${params?.id?.split("-")[0]+"-"+data?._id?.toString()}`)
                      
                     }} >
                       <TableCell className="font-medium flex items-center gap-x-3"><Folder className='text-yellow-500'/>{data.name}</TableCell>
                     
                       <TableCell className=" cursor-pointer">Folder</TableCell>
                       <TableCell className=" cursor-pointer">Private</TableCell>
                       <TableCell className=" cursor-pointer">{moment(data?.createdAt).subtract().calendar()}</TableCell>
                     </TableRow>
                 
                 </TableBody>
                       )
                     })
                   }
                  
                   {
                     data?.folder?.boards?.map?.((data,i)=>{
                       return(
     
                    <TableBody >
                  
                     <TableRow key={i} className={`cursor-pointer`} onClick={()=>{
                      //  data?.kind=="board"?router.push(`/singlefolder/${data?.subparent}`):router.push(`/docoment/${data?._id}`)
                        router.push(`/boards/${data?._id?.toString()}`)
                        console.log("faiz")
                     }} >
                       <TableCell className="font-medium flex items-center gap-x-3"><File className=''/>{data.name}</TableCell>
                     
                       <TableCell className=" cursor-pointer">{data?.kind}</TableCell>
                       <TableCell className=" cursor-pointer">Private</TableCell>
                       <TableCell className=" cursor-pointer">{moment(data?.createdAt).subtract().calendar()}</TableCell>
                     </TableRow>
                 
                 </TableBody>
                       )
                     })
                   }
                   {
                     data?.folder?.docoments?.map?.((data,i)=>{
                       return(
     
                    <TableBody >
                  
                     <TableRow key={i} className={`cursor-pointer`} onClick={()=>{
                      //  data?.kind=="board"?router.push(`/singlefolder/${data?.subparent}`):router.push(`/docoment/${data?._id}`)
                        router.push(`/docoment/${data?._id?.toString()}`)
                        console.log("faiz")
                     }} >
                       <TableCell className="font-medium flex items-center gap-x-3"><File className=''/>{data.name}</TableCell>
                     
                       <TableCell className=" cursor-pointer">{data?.kind}</TableCell>
                       <TableCell className=" cursor-pointer">Private</TableCell>
                       <TableCell className=" cursor-pointer">{moment(data?.createdAt).subtract().calendar()}</TableCell>
                     </TableRow>
                 
                 </TableBody>
                       )
                     })
                   }
                  
                   </Table>
                   }
        </div>
       </div>

     <div>
      
     </div>
      </div>       
       </div>
      </div>
      </div>
    </div>
    </div>
  )
}

export default page