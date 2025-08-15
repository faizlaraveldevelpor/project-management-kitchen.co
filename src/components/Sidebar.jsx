import { Rigth_Side_home_Page_Toggle } from '@/Config/redux/ToggleSlice'
import { Home, Inbox, MessageCircle, ProjectorIcon, Sliders, Users } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { useDispatch } from 'react-redux'

function Sidebar() {
    let dispatch=useDispatch()
  return (
    <div className='flex flex-col gap-y-6'>
        <Link href={`/`}>
        <div className='flex flex-col items-center cursor-pointer mt-6'>
            <span className=''><Home className='size-[20]'/></span>
            <span className='text-[10px]'>Home</span>
        </div>
        </Link>
        <div className='flex flex-col items-center cursor-pointer'>
            <span><Inbox className='size-[20]'/></span>
            <span className='text-[10px]'>Inbox</span>
        </div>
        <div className='flex flex-col items-center cursor-pointer'>
            <span><Users className='size-[20]'/></span>
            <span className='text-[10px]'>Cients</span>
        </div>
        <div className='flex flex-col items-center cursor-pointer'>
            <span><ProjectorIcon className='size-[20]'/></span>
            <span className='text-[10px]'>Tasks</span>
        </div>
        <div className='flex flex-col items-center cursor-pointer'>
            <span><MessageCircle className='size-[20]'/></span>
            <span className='text-[10px]'>Reminder</span>
        </div>
        <div className='flex flex-col items-center cursor-pointer'>
            <span onClick={()=>dispatch(Rigth_Side_home_Page_Toggle())}><Sliders className='size-[20]'/></span>
            {/* <span className='text-[10px]'>Reminder</span> */}
        </div>
    </div>
  )
}

export default Sidebar