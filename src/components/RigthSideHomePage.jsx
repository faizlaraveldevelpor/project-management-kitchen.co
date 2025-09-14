"use client"
import { FeaturesCreateModuleFnc } from '@/Config/redux/modulsSlice'
import { Folder, Home,File, Plus, ChevronDown, ChevronUp, FileSpreadsheet, Container } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

function RigthSideHomePage() {
  let router=useRouter()
  let [Browse,setbrowse]=useState(false)
  let [BrowseOptions,setBrowseOptions]=useState(false)
  let disptach=useDispatch()
  let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
  // console.log(LoginUser?.workSpace?.workSpace?.someOneAddedYou);
  console.log(LoginUser);
   let [asMemeberBoard,setasMemeberBoard]=useState(null)
   let [asMemeberDocoment,setasMemeberDocoment]=useState(null)
   let [asMemeberFolder,setasMemeberFolder]=useState(null)
//      let [role,setrole]=useState(null)
// console.log(role);

   
  return (
    <div className='  pt-5 pl-5 flex flex-col gap-y-4 border-r h-full absolute md:relative z-40 top-0 bg-white md:w-auto'>
      <div className='flex justify-between '>
        <div>
          <h3 className='font-semibold w-[100px] overflow-hidden  h-[20px] overflow-ellipsis'>{LoginUser?.workSpace?.workSpace?.name}</h3>
        </div>
        <div className='flex items-center mr-2 hover:bg-gray-100 w-[50px] justify-center h-[20px]' onClick={()=>disptach(FeaturesCreateModuleFnc(true))}>
          <span><Plus className='size-4 cursor-pointer'/></span>
          <span><ChevronDown className='size-4 cursor-pointer'/></span>
        </div>
      </div>
      <Link href={`/`}>
       <div className='flex items-center gap-x-2 cursor-pointer mt-3'>
            <span><Home className='size-4'/></span>
            <span className='text-[13px]'>Home</span>
        </div>
      </Link>
       
        <div className='flex items-center gap-x-2 cursor-pointer ' onMouseEnter={()=>setbrowse(()=>BrowseOptions==false?false:true)} onMouseLeave={()=>setbrowse(true)} onClick={()=>setBrowseOptions((perv)=>!perv)}>
            <span >
              <Folder className={` size-4`}/>
              
            
              </span>
            <span className='text-[13px]'>Browse</span>
        </div>
        <div className={` flex flex-col gap-y-3 ${BrowseOptions==true?"block ":"hidden"}`}>
          <Link href={`/allboards`}>
          <div className='flex items-center gap-x-2 cursor-pointer '>
            <span><File className='size-4'/></span>
            <span className='text-[13px]'>Boards</span>
        </div>
          </Link>
          <Link href={`/alldocoment`}>
          <div className='flex items-center gap-x-2  cursor-pointer '>
            <span><FileSpreadsheet className='size-4'/></span>
            <span className='text-[13px]'>Docoment</span>
        </div>
        </Link>
          <Link href={`/allfolders`}>
          <div className='flex items-center gap-x-2  cursor-pointer '>
            <span><Container className='size-4'/></span>
            <span className='text-[13px]'>Folders</span>
        </div>
        </Link>
        </div>
         <div  >
          {
            LoginUser?.workSpace?.workSpace?.someOneAddedYou?.map((data,i)=>{
             
              
              
              
              return(
                <div>
                 <div  onClick={()=>setasMemeberBoard((perv)=>perv==i?null:i)} className='flex items-center gap-x-2 cursor-pointer mb-2'>
                  <span ><Folder className='size-4'/></span>
            <span className='text-[13px] select-none'>{data?.admin?.name}</span>
            
                 </div>
                 <div className={`flex items-center gap-x-2 cursor-pointer my-2 ${i==asMemeberBoard?"block":"hidden"}`} onClick={()=>router.push(`/boards/${data?._id}`)}>

            <span><File className='size-4'/></span>
            <span className='text-[13px]'>{data?.name}</span>
        </div>
                </div>
              )
            })
          }
          {
            LoginUser?.workSpace?.workSpace?.someOneAddedYouDocoment?.map((data,i)=>{
             
                   let ediotr_check= data?.editor?.some((data)=>data?._id?.toString()==LoginUser?.workSpace?._id?.toString())
                   
                  
              
              return(
                <div>
                 <div  onClick={()=>setasMemeberDocoment((perv)=>perv==i?null:i)} className='flex items-center gap-x-2 cursor-pointer mb-2'>
                  <span ><Folder className='size-4'/></span>
            <span className='text-[13px] select-none'>{data?.creater?.name}</span>
            
                 </div>
                 <div className={`flex items-center gap-x-2 cursor-pointer my-2 ${i==asMemeberDocoment?"block":"hidden"} `} onClick={()=>ediotr_check==true?router.push(`/docoment/${data?._id}`):router.push(`/docomentview/${data?._id}`)}>

            <span><FileSpreadsheet className='size-4'/></span>
            <span className='text-[13px]'>{data?.name}</span>
        </div>
                </div>
              )
            })
          }
          {LoginUser?.workSpace?.workSpace?.someOneAddedYouFolder?.length>0?
            LoginUser?.workSpace?.workSpace?.someOneAddedYouFolder?.map((data,i)=>{
             
                   
                  
              
              return(
                <div>
                 <div  onClick={()=>setasMemeberFolder((perv)=>perv==i?null:i)} className='flex items-center gap-x-2 cursor-pointer mb-2'>
                  <span ><Folder className='size-4'/></span>
                  <p className='text-[13px]'>Folder</p>
            <span className='text-[13px] select-none'>{data?.creater?.name}</span>
            
                 </div>
                 <div className={`flex items-center gap-x-2 cursor-pointer my-2 ${i==asMemeberFolder?"block":"hidden"} `} onClick={()=>router.push(`/singlefolder/${data?._id+"-"+data?._id?.toString()}`)}>

            <span><Folder className='size-4'/></span>
            <span className='text-[13px]'>{data?.name}</span>
        </div>
                </div>
              )
            })
            :""
          }
           
        </div>
    </div>
  )
  
}

export default RigthSideHomePage