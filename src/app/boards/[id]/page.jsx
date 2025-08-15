"use client"
import AddmemberBoard from '@/components/ModelsFrontend/AddmemberBoard'
import { SingleBoardAllfeatureModel } from '@/components/ModelsFrontend/SingleBoardAllfeatureModel'
import RigthSideHomePage from '@/components/RigthSideHomePage'
import Sidebar from '@/components/Sidebar'
import Done from '@/components/SingleBoard/Done'
import Process from '@/components/SingleBoard/Process'
import SingleBoardTable from '@/components/SingleBoard/SingleBoardTable'
import Taskname from '@/components/SingleBoard/Taskname'
import Todo from '@/components/SingleBoard/Todo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useBoardNameChangeMutation, useCreateDoneMutation, useCreateProcessMutation, useCreateTaskNameMutation, useCreateTodoMutation, useGetBoardmemberMutation,  useGetDoneMutation, useGetProcessMutation, useGetTaskNameMutation, useGetTodosMutation, useWorkSpaceGetQuery } from '@/Config/redux/api'
import { Board_Table_Calender_Toggle_fnc } from '@/Config/redux/ToggleSlice'
import { IseditorOrAdmin } from '@/Config/redux/UserSlice'
import { File, Settings } from 'lucide-react'
import { useRouter } from 'next/router'
import React, { useEffect, useState }  from 'react'
import { useDispatch, useSelector } from 'react-redux'

function page({params}) {
  let dispatch=useDispatch()



    
 let [editBoardText,seteditBoardText]=useState({
  name:"",
  value:false
 })
        let [BoardmemberFnc,{data:BoardmemberData}]=useGetBoardmemberMutation()
        let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
        let Board_calander_table_toggle_useslector=useSelector((state)=>state?.ToggleSlice?.Board_Table_Calender_Toggle_initialState)
        let [createDoneApi,{data:createDoneData}]=useCreateDoneMutation()
        let [getDonefnc,{data:getDoneData}]=useGetDoneMutation()
        let [createProcessApi,{data:createProcessData}]=useCreateProcessMutation()
        let [getProcessfnc,{data:getProcessData}]=useGetProcessMutation()
        let [createTodoApi,{data}]=useCreateTodoMutation()
        let [getTodosfnc,{data:getTodosData}]=useGetTodosMutation()
        let [createTaskNameApi,{data:CreateTaskNameData}]=useCreateTaskNameMutation()
        let [getTaskNamefnc,{data:getTaskNameData}]=useGetTaskNameMutation()
        let [BoardNameChangeFnc,{data:BoardNameChangeData}]=useBoardNameChangeMutation()
        let Rigth_Side_home_Page_ToggleUseslector=useSelector((state)=>state?.ToggleSlice?.Rigth_Side_home_Page_Toggle_Initial_State)
        
       
       
        
         useEffect(()=>{
        let form=new FormData()
    form.append("boardId",params?.id)
    BoardmemberFnc(form)
    console.log(BoardmemberData);
    
        },[params?.id])
      
     let checkIsEditor=BoardmemberData?.findBoard?.editor?.filter((data)=>data?._id==LoginUser?.workSpace?._id)

                
              if (BoardmemberData?.
findBoard?.admin?._id==LoginUser?.workSpace?._id || checkIsEditor?.length>0) {
          dispatch(IseditorOrAdmin(true))
        }else{
          dispatch(IseditorOrAdmin(false))
        }
            
           
        
       
  
  
  return (
    <div onDoubleClick={()=>{
      if (editBoardText.value==true) {
      
       let form=new FormData()
                         form.append("boardId",params?.id)
        form.append("name",editBoardText.name)
        BoardNameChangeFnc(form)
        seteditBoardText((perv)=>({...perv,value:false,name:""}))
      }
    }}>
       <div className='bg-[#F8F6F4] py-4 h-screen pl-4 pb-10 '>
    <div className=' flex   justify-center w-full '>
        <span className=' mr-5'>
          <Input className={`md:w-[400px] h-[30px]  `}  placeholder={`search something`} />
        </span>
        <span className='cursor-pointer bg-green-500 hover:shadow hover:shadow-gray-600  text-white w-[30px] h-[30px] rounded-full flex justify-center  border '>
          <h3 className=''>F</h3>
        </span>
      
    </div>
    <div className='flex gap-x-3 mt-5 '>
      <div>
        <Sidebar/>
      </div>
      <div className='bg-white w-full rounded-lg shadow-md  border flex'>
      <div className={`relative ${Rigth_Side_home_Page_ToggleUseslector==true?"block":"hidden"}`}>
      <RigthSideHomePage/>
      
      </div>
     <div className='px-8 pt-5 w-full'>
      <div className='border-b w-full '>
      <div className='flex gap-x-2'>
        <span><File className='size-5'/></span>
        <span><h3 className={`font-semibold ${editBoardText.value==true?"hidden":"block select-none cursor-pointer"}`} onClick={()=>{
         BoardmemberData?.
findBoard?.admin?._id==LoginUser?.workSpace?._id? seteditBoardText((perv)=>({...perv,value:true})):""
        }}>{BoardmemberData?.
findBoard?.name}</h3></span>
        <Input className={`${editBoardText.value==true?"block w-[250px]":"hidden"}`} placeholder={`Enter your updated name`} onChange={(e)=>{
           seteditBoardText((perv)=>({...perv,name:e.target.value}))
       
        }} value={editBoardText.name}/>
      </div>
      
<div className='flex justify-between items-center '>
<div className='flex mt-4 gap-x-5 text-[13px]'>
        <h3 className='cursor-pointer hover:bg-gray-100 p-1 px-2 font-semibold hover:rounded-md  pb-2 hover:border-gray-200 border-black' onClick={()=>dispatch(Board_Table_Calender_Toggle_fnc("Board"))} >Board</h3>
        <h3 className='cursor-pointer hover:bg-gray-100 p-1 px-2 font-semibold hover:rounded-md  pb-2 hover:border-gray-200 border-black' onClick={()=>dispatch(Board_Table_Calender_Toggle_fnc("Table"))}>Table</h3>
        {/* <h3 className='cursor-pointer hover:bg-gray-100 p-1 px-2 font-semibold hover:rounded-md  pb-2 hover:border-gray-200 border-black'  onClick={()=>dispatch(Board_Table_Calender_Toggle_fnc("Calendar"))}>Calendar</h3> */}
</div>
<div className='flex gap-x-5 z-50'>
  <SingleBoardAllfeatureModel boardId={params?.id} BoardmemberData={BoardmemberData}/>
  {
    BoardmemberData?.
findBoard?.admin?._id==LoginUser?.workSpace?._id?<AddmemberBoard id={params?.id} />:""
  }

</div>
      </div>
   
      </div>     
      <div className={`flex flex-wrap gap-x-3 ${Board_calander_table_toggle_useslector=='Board'?"block":"hidden"}`}>
        <Taskname createTodoApi={createTaskNameApi} data={CreateTaskNameData} getTodosData={getTaskNameData} getTodosfnc={getTaskNamefnc} BoardmemberData={BoardmemberData}  />
        <Todo createTodoApi={createTodoApi} data={data} getTodosfnc={getTodosfnc} getTodosData={getTodosData}/>
      <Process createTodoApi={createProcessApi} getTodosfnc={getProcessfnc} data={createProcessData} getTodosData={getProcessData}/>
      <Done createTodoApi={createDoneApi} getTodosfnc={getDonefnc} data={createDoneData} getTodosData={getDoneData}/>
      </div>
      <div className={`${Board_calander_table_toggle_useslector=="Table"?"block":"hidden"}`}>
      <SingleBoardTable createTaskNameApi={createTaskNameApi} CreateTaskNameData={CreateTaskNameData} getTaskNamefnc={getTaskNamefnc} getTaskNameData={getTaskNameData} createTodoApi={createTodoApi} data={data} getTodosfnc={getTodosfnc} getTodosData={getTodosData} createProcessApi={createProcessApi} getProcessfnc={getDonefnc} createProcessFncData={createProcessData} getProcessData={getProcessData} createDoneApi={createDoneApi} getDonefnc={getDonefnc} createprocessLabelFncData={createDoneData} getdoneData={getDoneData} boardId={params?.id}/>
      </div>
     </div>
      </div>
    </div>
    </div>
    </div>
  )
}

export default page