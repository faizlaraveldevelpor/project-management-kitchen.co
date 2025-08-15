"use client"
import React, { useEffect, useState } from 'react'
import { Button } from '../ui/button'
import { Cross, Ellipsis, Plus } from 'lucide-react'
import { Input } from '../ui/input'
import { useCreateTaskNameMutation, useDeleteTasknameMutation, useGetTaskNameMutation, useTasknameUpdateMutation } from '@/Config/redux/api'
import { useParams } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { editTextFnc } from '@/Config/redux/ToggleSlice'
import { BoardFeatureModel } from '../ModelsFrontend/BoardFeatureModel'
import moment from 'moment'

function Todo({createTodoApi,data,getTodosData,getTodosfnc,BoardmemberData}) {
    console.log(BoardmemberData);
    
     let dispatch=useDispatch()
    let editTextUseslector=useSelector((state)=>state?.ToggleSlice?.editText_InitialState)
    let [CreateTodoToggle,setCreateTodoToggle]=useState(false)
    let [TodoText,setTodoText]=useState('')
    // edit text usestate
    let [text,setText]=useState("")
    // let [createTodoApi,{data}]=useCreateTaskNameMutation()
    // let [getTodosfnc,{data:getTodosData}]=useGetTaskNameMutation()
    let params=useParams()
let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
    let SubmitBtn=()=>{
    let form=new FormData()
    form.append("text",TodoText)
    form.append("boardId",params?.id)
    createTodoApi(form)
   
    setCreateTodoToggle(false)
     setTodoText("")
    }
    useEffect(()=>{
        let form= new FormData()
        form.append("boardId",params?.id)
        getTodosfnc(form)
    },[params?.id])
    console.log(getTodosData);
      let [TasknameUpdateFnc,{data:updateTasknameDataApi}] =useTasknameUpdateMutation()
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
  let [deleteTaskName,{data:deleteTasknameData}]=useDeleteTasknameMutation()
      // Delete TASK NAME TEXT
  let DeleteTasname=(data)=>{
  
   let TaskNameDeleteForm=new FormData()
   TaskNameDeleteForm.append("boardID",data?.boardId)
   TaskNameDeleteForm.append("tasknameID",data?._id)
  TaskNameDeleteForm.append("workspaceId",LoginUser?.workSpace?.workSpace?._id)
  TaskNameDeleteForm.append("text",text)
  deleteTaskName(TaskNameDeleteForm)
  }
let IsediorOadmin=useSelector((state)=>state?.UserSlice?.IseditorOrAdmin_IntialState)


  return (
    <div className='mt-4' onDoubleClick={()=>{
                            dispatch(editTextFnc(null))
                        }}>
        <div className='bg-gray-100 w-[200px] h-fit pt-2 px-2  rounded-md'>
            <span className='flex gap-x-2 items-center'>
                <h3 className='bg-gray-200 px-2 rounded-md font-semibold text-[14px]'>Task Name</h3>
                <p className='text-[13px]'>{getTodosData?.findTodos?.length}</p>
            </span>
            {
                getTodosData?.findTodos?.map((data,i)=>{
                    return(
                        <div key={i} className='' >
                        
                        <div className='border mx-2 mt-2 px-2 py-2 rounded-md cursor-pointer hover:border-blue-400 text-[14px]'>
                            <div className='flex justify-between'>
                            <h3 className={`font-medium w-[100px] select-none ${editTextUseslector==data?._id?"hidden":"block"}`} onClick={()=>{
                                IsediorOadmin==true?dispatch(editTextFnc(data?._id)):""
                            }}>{data?.text}</h3>
                                {
                                    IsediorOadmin==true?<BoardFeatureModel Deletetasks={DeleteTasname} data={data} BoardmemberData={BoardmemberData}/>:""
                                }
                                   
                                    
                                
                                
                            
                        
                            </div>
                                {/* this map for show labels */}
                            <div className='flex flex-wrap gap-1 my-3 '>

                                {
                                    data?.label?.map((data,i)=>{
                                        return(
                                            <>
                                <span className={`  rounded-md text-[13px]  font-semibold  p-1 ${data}`}>{data}</span>
                                            </>
                                        )
                                    })
                                }
                            </div>
                              <span className={`bg-gray-200 px-2 rounded-md text-[13px] font-semibold ${data?.dueDate?"block w-fit":"hidden"}`}>{moment(data?.dueDate).subtract().calendar()}</span>
                               {
                                   IsediorOadmin==true?<div className={` ${editTextUseslector==data?._id?"block mt-8 ml-1 ":"hidden"}`} >
                                          <Input className={`border-none active:border-none focus:border-none select-none rounded-md outline-none active:outline-none  focus:outline-none  active:shadow-none shadow-none focus:shadow-none`} placeholder={`enter your update text`} onChange={(e)=>setText(e.target.value)}></Input>
                                          <Button className={`mt-2 cursor-pointer select-none  z-40 rounded-md w-full`} onClick={()=>{
                                            updateTextTasname(data)
                                             dispatch(editTextFnc(null))
                                          }}>Done</Button>
                                        </div>
                              :""
                                }
                                
                              
                                        
                        </div>
                     
                        
                        </div>
                    )
                })
            }
          {
            IsediorOadmin==true?<>
             <Input className={`mt-2 h-fit ${CreateTodoToggle==true?"block h-fit":"hidden"}`} value={TodoText} placeholder={`Enter your text`} onChange={(e)=>setTodoText(e.target.value)}/>
            <span className='flex items-center w-full hover:bg-gray-200 my-2 rounded-md px-1 cursor-pointer'>
                <Plus className={`text-gray-500 size-4 ${CreateTodoToggle==true?"hidden":"block"}`}/>
                <Button className={` bg-transparent text-gray-500 hover:bg-transparent hover:text-gray-500 text-[11px] border-none shadow-none cursor-pointer ${CreateTodoToggle==true?"hidden":"block"}`} onClick={()=>setCreateTodoToggle(true)}>Create</Button>
                
            </span>
            </>:""
          }
            <span className='flex items-center w-full gap-x-4  rounded-md px-1 '>
                <p className={`text-gray-500 text-[12px] cursor-pointer hover:bg-gray-200 px-2 py-1 hover:rounded-sm ${CreateTodoToggle==false?"hidden":"block"}`} onClick={()=>setCreateTodoToggle(false)}>X</p>
                <Button className={` bg-transparent text-gray-500 hover:bg-transparent  hover:text-gray-500 text-[11px] border-none shadow-none cursor-pointer  ${CreateTodoToggle==false?"hidden":"block"}`} onClick={()=>SubmitBtn()} disabled={TodoText==''?true:false}>Save</Button>
            </span>
        </div>
    </div>
  )
}

export default Todo