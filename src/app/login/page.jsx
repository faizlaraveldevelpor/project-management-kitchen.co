"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useLoginUserMutation } from '@/Config/redux/api'
import { redirect } from 'next/dist/server/api-utils'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function page() {
  let router=useRouter()
  let [userdata,setuserdata]=useState({
    email:"",
    password:""
  })
  let [loginapiFnc,{data,isSuccess}]=useLoginUserMutation()
let loginFnc=()=>{
let loginFormData=new FormData()
loginFormData.append("email",userdata?.email)
loginFormData.append("password",userdata?.password)
loginapiFnc(loginFormData)
}
useEffect(()=>{
router.replace("/")

},[isSuccess])
  return (
    <div className='flex flex-col items-center' onKeyDown={(e)=>{
      if (e.key=="Enter") {
        loginFnc()
        
      }
    }}>
        <div className='  mt-20 md:w-[500px] flex flex-col '>
         <h1 className='font-bold md:text-[40px] text-[22px] '>Login to your workspace</h1>
         <p className='text-center mt-2'>Enter your workspace’s Kitchen URL</p>
         <div className='mt-10 flex flex-col gap-y-8 items-center'>
            <Input placeholder={`Enter your email`} onChange={(e)=>setuserdata((perv)=>({...perv,email:e.target.value}))}/>
            <Input  placeholder={`Enter your password`} onChange={(e)=>setuserdata((perv)=>({...perv,password:e.target.value}))}/>
            <Button className={`text-white cursor-pointer bg-orange-500 hover:bg-orange-400 h-[40px] w-[100%]`} onClick={()=>loginFnc()}>Login</Button>
            <Link href={'/register'}><p className='font-semibold cursor-pointer'>Register</p></Link>
         </div>
        </div>
    </div>
  )
}

export default page