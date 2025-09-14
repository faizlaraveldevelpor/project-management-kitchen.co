import { FeaturesCreateModuleFnc,CreateBoardFnc } from '@/Config/redux/modulsSlice'
import { Cross, File, FileSpreadsheet } from 'lucide-react'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CreateBoardModule from './CreateBoardModule'
import AddMemberModel from './AddMemberModel'
import CreateDocomentModel from './CreateDocomentModel'
import CreateFolder from './CreateFolder'

function CreateFeaturesModel() {
        
  // let [CreateBoardFnc,{data}]=useCreateBoardMutation()
let dispatch=useDispatch()
  return (
    <div className='border bg-white w-[200px] px-3'>
        <div className='flex justify-between border-b py-1'>
            <h3 className='font-semibold'>Create</h3>
            <h3 className={`hover:bg-gray-100 rounded-md w-[30px] text-center cursor-pointer `} onClick={()=>dispatch(FeaturesCreateModuleFnc(false))}>X</h3>
        </div>
          <div className='mt-2 mb-2 '>
                    <div className='flex items-center gap-x-2 cursor-pointer ' onClick={()=> {
                       
                      dispatch(FeaturesCreateModuleFnc(false))
                    } }>
           
           <div className='flex flex-col '>
             <span className='hover:bg-gray-100 w-[180px] py-1 px-1'><CreateBoardModule /></span>
            <span className='hover:bg-gray-100 w-[180px] py-1 px-1'><AddMemberModel /></span>
            <span className='hover:bg-gray-100 w-[180px] py-1 px-1'><CreateDocomentModel /></span>
            <span className='hover:bg-gray-100 w-[180px] py-1 px-1'><CreateFolder/></span>
           </div>
            
            
        </div>
          </div>
    </div>
  )
}

export default CreateFeaturesModel