import React, { useEffect } from 'react'
import CreateFeaturesModel from './CreateFeaturesModel'
import { useDispatch, useSelector } from 'react-redux'
import { useWorkSpaceGetQuery } from '@/Config/redux/api'
import { LoginUserFnc } from '@/Config/redux/UserSlice'
import CreateBoardModule from './CreateBoardModule'

function AllModels({children}) {
  let dispatch=useDispatch()
  let featureCreateUseslector=useSelector((state)=>state.ModelsSlice.FeaturesCreateInitialState)
  let CreateBoardModuleUselector=useSelector((state)=>state?.ModelsSlice?.createBoardInitalState)
      let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
  console.log(LoginUser);
  
   let {data}=useWorkSpaceGetQuery()

    
    useEffect(()=>{
    dispatch(LoginUserFnc(data))
    },[data])
  return (
    <div className='relative'>
        {/* <div className={`absolute top-20 z-50  flex w-full justify-center `}>
            {/* <CreateBoardModule LoginUser={LoginUser}/> */}

        {/* </div> */} 
        
        <div className={`absolute z-50 top-28 left-48  ${featureCreateUseslector==true?"block":"hidden"}`}>
            <CreateFeaturesModel/>

        </div>
          {children}
    </div>
  )
}

export default AllModels