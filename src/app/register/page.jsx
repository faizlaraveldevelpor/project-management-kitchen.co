"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useRegisterUserMutation, useWorkSpacecreateMutation } from '@/Config/redux/api'
import { useRouter } from 'next/navigation'

import React, { useEffect, useState } from 'react'

function page() {
    let router=useRouter()
    let [userdata,setuserdata]=useState({
        name:"",
        email:"",
        password:"",
        workspacename:""
    })
    let [registerApifnc,{data,isSuccess}]=useRegisterUserMutation()
    let [workSpacecreate,{data:workSpacecreateData}]=useWorkSpacecreateMutation()

    let createUserfnc=()=>{
if (userdata?.email==""||userdata?.name==""||userdata?.password==""||userdata?.workspacename=="") {
  return  alert("add data all the fields")
}
let RegisterForm=new FormData()
RegisterForm.append("email",userdata?.email)
RegisterForm.append("password",userdata?.password)
RegisterForm.append("name",userdata?.name)

registerApifnc(RegisterForm)



    }
    let workSpaceNameForm=new FormData()
workSpaceNameForm.append("name",userdata?.workspacename)
    useEffect(()=>{
        workSpacecreate(workSpaceNameForm)
        if (data?.message=="user created successfully") {
            router.replace("/")
        }
        
    },[isSuccess])

  return (
    <div className='flex flex-col items-center' onKeyDown={(e)=>{
        if (e.key=="Enter") {
            createUserfnc()
        }
    }}>
        <div className='  mt-20 md:w-[500px] flex flex-col '>
         <h1 className='font-bold md:text-[35px] text-[22px] '>Register to your workspace</h1>
         <p className='text-center mt-2'>Enter your workspace’s Kitchen URL</p>
         <div className='mt-10 flex flex-col gap-y-8 items-center'>
            <Input placeholder={`Enter your name`} type={`text`} onChange={(e)=>setuserdata((perv)=>({...perv,name:e.target.value}))}/>
            <Input placeholder={`Enter your email`} type={`email`} onChange={(e)=>setuserdata((perv)=>({...perv,email:e.target.value}))}/>
            <Input  placeholder={`Enter your password`} type={`password`} onChange={(e)=>setuserdata((perv)=>({...perv,password:e.target.value}))}/>
            <Input  placeholder={`Enter your workdpace name`} type={`text`} onChange={(e)=>setuserdata((perv)=>({...perv,workspacename:e.target.value}))}/>
            <Button className={`text-white cursor-pointer bg-orange-500 hover:bg-orange-400 h-[40px] w-[100%]`} onClick={()=>createUserfnc()}>Register</Button>
         </div>
        </div>
    </div>
  )
}

export default page