"use client"
import React, { useEffect, useState } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useDispatch, useSelector } from 'react-redux';
import { dueDateCalanderToggleFnc, editTextFnc, Tag_toggle_fnc } from '@/Config/redux/ToggleSlice';
import  { DropdownMenuCheckboxes } from '../ModelsFrontend/TagToggle';
import { DueDateCalander } from './DueDateCalander';
import { Ellipsis } from 'lucide-react';
import { Button } from '../ui/button';
import { useDoneUpdateMutation, useGetBoardMutation, useProcessUpdateMutation, useTasknameUpdateMutation,  useTodoUpdateMutation } from '@/Config/redux/api';
import moment from 'moment';
import { Input } from '../ui/input';
import { MemeberModel } from '../ModelsFrontend/MemeberModel';

function SingleBoardTable({createTaskNameApi,CreateTaskNameData,getTaskNamefnc,getTaskNameData,createTodoApi,data,getTodosfnc,getTodosData,createProcessApi,getProcessfnc,createProcessFncData,getProcessData,getdoneData,boardId}) {
  let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)



    let IsediorOadmin=useSelector((state)=>state?.UserSlice?.IseditorOrAdmin_IntialState)   
  let [TasknameUpdateFnc,{data:updateTasknameDataApi}] =useTasknameUpdateMutation()
   let [TodoUpdateFnc,{data:updateTodoDataApi}] =useTodoUpdateMutation()
   let [ProcessUpdateFnc,{data:updateProcessDataApi}] =useProcessUpdateMutation()
   let [DoneUpdateFnc,{data:updateDoneDataApi}] =useDoneUpdateMutation()
  let dispatch=useDispatch()
  let DueDateCelanderUseslector=useSelector((state)=>state?.ToggleSlice?.dueDateCalanderToggle)
  
  let editTextUseslector=useSelector((state)=>state?.ToggleSlice?.editText_InitialState)
 console.log(editTextUseslector);
 let TaskNameUpdateform=new FormData()
// edit text usestate
let [text,setText]=useState("")
  // TaskName Due Date Btn
  let UpdatetaskNameDueDateBtn=(taskaneId,BoardId)=>{
    TaskNameUpdateform.append("tasknameID",taskaneId)
TaskNameUpdateform.append("boardID",BoardId)
TaskNameUpdateform.append("workspaceId",LoginUser?.workSpace?.workSpace?._id)
TasknameUpdateFnc(TaskNameUpdateform)
  }
  // Todo due date update
  let UpdateTodoDueDateBtn=(taskaneId,BoardId)=>{
    TaskNameUpdateform.append("tasknameID",taskaneId)
TaskNameUpdateform.append("boardID",BoardId)
TaskNameUpdateform.append("workspaceId",LoginUser?.workSpace?.workSpace?._id)
TodoUpdateFnc(TaskNameUpdateform)
  }
  // Process due date update
  let UpdateProcessDueDateBtn=(taskaneId,BoardId)=>{
    TaskNameUpdateform.append("tasknameID",taskaneId)
TaskNameUpdateform.append("boardID",BoardId)
TaskNameUpdateform.append("workspaceId",LoginUser?.workSpace?.workSpace?._id)
ProcessUpdateFnc(TaskNameUpdateform)
  }
  // Done due date update
  let UpdateDoneDueDateBtn=(taskaneId,BoardId)=>{
    TaskNameUpdateform.append("tasknameID",taskaneId)
TaskNameUpdateform.append("boardID",BoardId)
TaskNameUpdateform.append("workspaceId",LoginUser?.workSpace?.workSpace?._id)
DoneUpdateFnc(TaskNameUpdateform)
  }
  // UPDATE TASK NAME TEXT
  let updateTextTasname=(data)=>{
     if (text=="") {
       return alert("enter updated text")
    }
   let TaskNameTextUpdateForm=new FormData()
   TaskNameTextUpdateForm.append("boardID",data?.boardId)
   TaskNameTextUpdateForm.append("tasknameID",data?._id)
  TaskNameTextUpdateForm.append("workspaceId",LoginUser?.workSpace?.workSpace?._id)
  TaskNameTextUpdateForm.append("text",text)
  TasknameUpdateFnc(TaskNameTextUpdateForm)
  }
  // UPDATE Todo NAME TEXT
  let updateTextTodo=(data)=>{
     if (text=="") {
       return alert("enter updated text")
    }
   let TaskNameTextUpdateForm=new FormData()
   TaskNameTextUpdateForm.append("boardID",data?.boardId)
   TaskNameTextUpdateForm.append("tasknameID",data?._id)
  TaskNameTextUpdateForm.append("workspaceId",LoginUser?.workSpace?.workSpace?._id)
  TaskNameTextUpdateForm.append("text",text)
  TodoUpdateFnc(TaskNameTextUpdateForm)
  }
  // UPDATE Process NAME TEXT
  let updateTextProcess=(data)=>{
     if (text=="") {
       return alert("enter updated text")
    }
   let TaskNameTextUpdateForm=new FormData()
   TaskNameTextUpdateForm.append("boardID",data?.boardId)
   TaskNameTextUpdateForm.append("tasknameID",data?._id)
  TaskNameTextUpdateForm.append("workspaceId",LoginUser?.workSpace?.workSpace?._id)
  TaskNameTextUpdateForm.append("text",text)
  ProcessUpdateFnc(TaskNameTextUpdateForm)
  }
  // UPDATE Done NAME TEXT
  let updateDoneProcess=(data)=>{
     if (text=="") {
       return alert("enter updated text")
    }
   let TaskNameTextUpdateForm=new FormData()
   TaskNameTextUpdateForm.append("boardID",data?.boardId)
   TaskNameTextUpdateForm.append("tasknameID",data?._id)
  TaskNameTextUpdateForm.append("workspaceId",LoginUser?.workSpace?.workSpace?._id)
  TaskNameTextUpdateForm.append("text",text)
  DoneUpdateFnc(TaskNameTextUpdateForm)
  }
  return (
    <>
    
     <Table onClick={()=>console.log("faiz")}>
      <TableHeader>
        <TableRow>
          <TableHead className="">Name</TableHead>
          <TableHead className={``}>List</TableHead>
          <TableHead className={``}>Labels</TableHead>
          <TableHead className="">Due Date</TableHead>
          <TableHead className="">Members</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {getTaskNameData?.findTodos.map((data,i) => (
          
          <TableRow key={i} className={`cursor-pointer`}>
             <TableCell className={`font-medium w-[200px] text-ellipsis text-wrap overflow-hidden ${editTextUseslector==data?._id?"hidden":"block"}`} onDoubleClick={()=>{
              IsediorOadmin==true?dispatch(editTextFnc(data?._id)):""
             }} >{data?.text}</TableCell>
            <div className={` ${editTextUseslector==data?._id?"block mt-8 ml-1":"hidden"}`} >
              <Input className={`border-none active:border-none focus:border-none select-none rounded-md outline-none active:outline-none  focus:outline-none  active:shadow-none shadow-none focus:shadow-none`} placeholder={`enter your update text`} onChange={(e)=>setText(e.target.value)}></Input>
              <Button className={`relative -top-9 left-[78%] select-none  z-40 rounded-md`} onClick={()=>{
                updateTextTasname(data)
                 dispatch(editTextFnc(null))
              }}>Done</Button>
            </div>
            <TableCell ><p className={`bg-gray-400 w-fit px-2 py-[1px] rounded-md`}>{data?.type}</p></TableCell>
            <TableCell  className={``}>
             <div className={`flex  w-[100px] ${data?.label?.length>2?"scrollbar-hide overflow-x-scroll":""} `}>
              {/* THIS MAP FOR TASKNAME */}
              {
              data?.label?.map((data,i)=>{
                return(
                  <div className='flex  ' key={i}>
                  <span className={`${data} w-[50px] border h-[20px] rounded-md mb-2`}>
                   
                  </span>
                  
                  </div>
                )
              })
             }
             </div>
             <span className=''>
             {
              IsediorOadmin==true? <DropdownMenuCheckboxes id={data}/>:""
             }
             </span>
            
            </TableCell>
            
            <TableCell className="relative" >
              <h3 className={`z-30  ${data?.dueDate?"block font-semibold ":"hidden"}`}>{moment(data?.dueDate).subtract().calendar()}</h3>
              {
                IsediorOadmin==true?<Ellipsis onClick={()=>dispatch(dueDateCalanderToggleFnc({id:data?._id}))} className=''/>:""
              }
              
            
  
             
             <span className={`relative ${DueDateCelanderUseslector?.id==data?._id?"block":"hidden"}`}>
              <span className={`absolute z-30 `}>
                
                <DueDateCalander TaskNameUpdateform={TaskNameUpdateform}/>
              </span>
              
              <h3 className='absolute top-0 left-[233px] text-[17px] cursor-pointer z-30 ' onClick={()=>dispatch(dueDateCalanderToggleFnc({index:"i"}))}>X</h3>
              <Button className={`absolute z-30 top-[280px] left-16 bg-white border text-black hover:bg-black hover:text-white cursor-pointer`} onClick={()=>{
                UpdatetaskNameDueDateBtn(data?._id,data?.boardId),
                dispatch(dueDateCalanderToggleFnc({index:"i"}))
              }}>Add Due Date</Button>
             </span>
             
            
          
              
            </TableCell>
            <TableCell>
              <MemeberModel boardId={boardId}/>
            </TableCell>
           
          </TableRow>
        ))}
        {/* THIS MAP FOR TODO */}
        {getTodosData?.findTodos.map((data,i) => (
          
          <TableRow key={i} className={`cursor-pointer`} >
            <TableCell className={`font-medium w-[200px] text-ellipsis text-wrap overflow-hidden ${editTextUseslector==data?._id?"hidden":"block"}`} onDoubleClick={()=>{
              IsediorOadmin==true?dispatch(editTextFnc(data?._id)):""
            }} >{data?.text}</TableCell>
           {IsediorOadmin==true? <div className={` ${editTextUseslector==data?._id?"block mt-8 ml-1":"hidden"}`} >
              <Input className={`border-none active:border-none focus:border-none select-none rounded-md outline-none active:outline-none  focus:outline-none  active:shadow-none shadow-none focus:shadow-none`} placeholder={`enter your update text`} onChange={(e)=>setText(e.target.value)}></Input>
              <Button className={`relative -top-9 left-[78%] select-none  z-40 rounded-md`} onClick={()=>{
                updateTextTodo(data),
                dispatch(editTextFnc(null))
              }}>Done</Button>
            </div>:""}
            <TableCell ><p className={`bg-gray-400 w-fit px-2 py-[1px] rounded-md`}>{data?.type}</p></TableCell>
            <TableCell  className={``}>
             <div className={`flex  w-[100px] ${data?.label?.length>2?"scrollbar-hide overflow-x-scroll":""} `}>
              {
              data?.label?.map((data,i)=>{
                return(
                  <div className='flex  ' key={i}>
                  <span className={`${data} w-[50px] border h-[20px] rounded-md mb-2`}>
                   
                  </span>
                  
                  </div>
                )
              })
             }
             </div>
             {IsediorOadmin==true?<span className=''>
              <DropdownMenuCheckboxes  todoId={data}/>
             </span>:""}
            
            </TableCell>
            
            <TableCell className="relative">
               <h3 className={`z-30 ${data?.dueDate?"block font-semibold ":"hidden"}`}>{moment(data?.dueDate).subtract().calendar()}</h3>
              {IsediorOadmin==true?<Ellipsis onClick={()=>dispatch(dueDateCalanderToggleFnc({id:data?._id}))} className=''/>:""}
              
            
  
             
             <span className={`relative ${DueDateCelanderUseslector?.id==data?._id?"block":"hidden"}`}>
              <span className={`absolute z-30 `}>
                
                <DueDateCalander TaskNameUpdateform={TaskNameUpdateform}/>
              </span>
              <h3 className='absolute top-0 left-[233px] text-[17px] cursor-pointer z-30 ' onClick={()=>dispatch(dueDateCalanderToggleFnc({index:"i"}))}>X</h3>
              <Button className={`absolute z-30 top-[280px] left-16 bg-white border text-black hover:bg-black hover:text-white cursor-pointer`} onClick={()=>{
                UpdateTodoDueDateBtn(data?._id,data?.boardId),
                dispatch(dueDateCalanderToggleFnc({index:"i"}))
              }}>Add Due Date</Button>
             </span>
             
            
            </TableCell>
            <TableCell>
              <MemeberModel boardId={boardId}/>
            </TableCell>
          </TableRow>
        ))}
        {/* THIS MAP FOR PROCESS */}
        {getProcessData?.findTodos.map((data,i) => (
          <TableRow key={i} className={`cursor-pointer`}>
             <TableCell className={`font-medium w-[200px] text-ellipsis text-wrap overflow-hidden ${editTextUseslector==data?._id?"hidden":"block"}`} onDoubleClick={()=>{
              IsediorOadmin==true?dispatch(editTextFnc(data?._id)):""
             }} >{data?.text}</TableCell>
            {IsediorOadmin==true?<div className={` ${editTextUseslector==data?._id?"block mt-8 ml-1":"hidden"}`} >
              <Input className={`border-none active:border-none focus:border-none select-none rounded-md outline-none active:outline-none  focus:outline-none  active:shadow-none shadow-none focus:shadow-none`} placeholder={`enter your update text`} onChange={(e)=>setText(e.target.value)}></Input>
              <Button className={`relative -top-9 left-[78%] select-none  z-40 rounded-md`} onClick={()=>{
                updateTextProcess(data),
                dispatch(editTextFnc(null))
              }}>Done</Button>
            </div>:""}
            <TableCell ><p className={`bg-gray-400 w-fit px-2 py-[1px] rounded-md`}>{data?.type}</p></TableCell>
            <TableCell  className={``}>
             <div className={`flex  w-[100px] ${data?.label?.length>2?"scrollbar-hide overflow-x-scroll":""} `}>
              {
              data?.label?.map((data,i)=>{
                return(
                  <div className='flex  ' key={i}>
                  <span className={`${data} w-[50px] border h-[20px] rounded-md mb-2`}>
                   
                  </span>
                  
                  </div>
                )
              })
             }
             </div>
             {IsediorOadmin==true?<span className=''>
              <DropdownMenuCheckboxes  process={data}/>
             </span>:""}
            
            </TableCell>
            
            <TableCell className="relative">
              <h3 className={`z-30 ${data?.dueDate?"block font-semibold ":"hidden"}`}>{moment(data?.dueDate).subtract().calendar()}</h3>
              {IsediorOadmin==true?<Ellipsis onClick={()=>dispatch(dueDateCalanderToggleFnc({id:data?._id}))} className=''/>:""}
              
            
  
             
             <span className={`relative ${DueDateCelanderUseslector?.id==data?._id?"block":"hidden"}`}>
              <span className={`absolute z-30 `}>
                
                {IsediorOadmin==true?<DueDateCalander TaskNameUpdateform={TaskNameUpdateform}/>:""}
              </span>
              <h3 className='absolute top-0 left-[233px] text-[17px] cursor-pointer z-30 ' onClick={()=>dispatch(dueDateCalanderToggleFnc({index:"i"}))}>X</h3>
              <Button className={`absolute z-30 top-[280px] left-16 bg-white border text-black hover:bg-black hover:text-white cursor-pointer`} onClick={()=>{
                UpdateProcessDueDateBtn(data?._id,data?.boardId),
                dispatch(dueDateCalanderToggleFnc({index:"i"}))
              }}>Add Due Date</Button>
             </span>
             
            
            </TableCell>
            <TableCell>
              <MemeberModel boardId={boardId}/>
            </TableCell>
          </TableRow>
        ))}
        {/* THIS MAP FOR DONE */}
        {getdoneData?.findTodos.map((data,i) => (
          <TableRow key={i} className={`cursor-pointer`}>
             <TableCell className={`font-medium w-[200px] text-ellipsis text-wrap overflow-hidden ${editTextUseslector==data?._id?"hidden":"block"}`} onDoubleClick={()=>{
              IsediorOadmin==true?dispatch(editTextFnc(data?._id)):""
             }} >{data?.text}</TableCell>
            {IsediorOadmin==true?<div className={` ${editTextUseslector==data?._id?"block mt-8 ml-1":"hidden"}`} >
              <Input className={`border-none active:border-none focus:border-none select-none rounded-md outline-none active:outline-none  focus:outline-none  active:shadow-none shadow-none focus:shadow-none`} placeholder={`enter your update text`} onChange={(e)=>setText(e.target.value)}></Input>
              <Button className={`relative -top-9 left-[78%] select-none  z-40 rounded-md`} onClick={()=>{
                updateDoneProcess(data),
                dispatch(editTextFnc(null))
              }}>Done</Button>
            </div>:""}
            <TableCell ><p className={`bg-gray-400 w-fit px-2 py-[1px] rounded-md`}>{data?.type}</p></TableCell>
            <TableCell  className={``}>
             <div className={`flex  w-[100px] ${data?.label?.length>2?"scrollbar-hide overflow-x-scroll":""} `}>
              {
              data?.label?.map((data,i)=>{
                return(
                  <div className='flex  ' key={i}>
                  <span className={`${data} w-[50px] border h-[20px] rounded-md mb-2`}>
                   
                  </span>
                  
                  </div>
                )
              })
             }
             </div>
             {IsediorOadmin==true?<span className=''>
              <DropdownMenuCheckboxes  done={data}/>
             </span>:""}
            
            </TableCell>
            
            <TableCell className="relative">
                <h3 className={`z-30 ${data?.dueDate?"block font-semibold ":"hidden"}`}>{moment(data?.dueDate).subtract().calendar()}</h3>
              {IsediorOadmin==true?<Ellipsis onClick={()=>dispatch(dueDateCalanderToggleFnc({id:data?._id}))} className=''/>:""}
              
            
  
             
             <span className={`relative ${DueDateCelanderUseslector?.id==data?._id?"block":"hidden"}`}>
              <span className={`absolute z-30 `}>
                
                {IsediorOadmin==true?<DueDateCalander TaskNameUpdateform={TaskNameUpdateform}/>:""}
              </span>
              <h3 className='absolute top-0 left-[233px] text-[17px] cursor-pointer z-30 ' onClick={()=>dispatch(dueDateCalanderToggleFnc({index:"i"}))}>X</h3>
              <Button className={`absolute z-30 top-[280px] left-16 bg-white border text-black hover:bg-black hover:text-white cursor-pointer`} onClick={()=>{
                UpdateDoneDueDateBtn(data?._id,data?.boardId),
                dispatch(dueDateCalanderToggleFnc({index:"i"}))
              }}>Add Due Date</Button>
             </span>
             
            
            </TableCell>
            <TableCell>
              <MemeberModel boardId={boardId}/>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
    
        </TableRow>
      </TableFooter>
    </Table>
    </>
   
  )
}

export default SingleBoardTable