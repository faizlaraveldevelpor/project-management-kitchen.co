'use client'; // ✅ Required in App Router

import { useEffect, useRef, useState } from 'react';
import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import EditorjsList from '@editorjs/list';
import ImageTool from '@editorjs/image';
import Table from '@editorjs/table'
import AddmemberBoard from '@/components/ModelsFrontend/AddmemberBoard'
import { SingleBoardAllfeatureModel } from '@/components/ModelsFrontend/SingleBoardAllfeatureModel'
import RigthSideHomePage from '@/components/RigthSideHomePage'
import Sidebar from '@/components/Sidebar'

import { Input } from '@/components/ui/input'
import { useDocomentNameUpdateMutation, useGetBoardmemberMutation, useGetDocomentMutation, useLogoutUserMutation, useUpdateDocomentMutation } from '@/Config/redux/api'

import { File, FileSpreadsheet, Settings } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { Button } from '@/components/ui/button';
import { SingleDocoment } from '@/components/ModelsFrontend/SingleDocoment';
import AddmemberDocoment from '@/components/ModelsFrontend/AddmemberDocoment';
import AlldocomentMember from '@/components/ModelsFrontend/AlldocomentMember';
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
function page({params}) {
  let router=useRouter()
  let [role,setrole]=useState(null)
    let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
  let dispatch=useDispatch()
    let [DocomentGetFnc,{data:docomentGetData}]=useGetDocomentMutation()
          
        let Rigth_Side_home_Page_ToggleUseslector=useSelector((state)=>state?.ToggleSlice?.Rigth_Side_home_Page_Toggle_Initial_State)
             const editorRef = useRef(null);
             let [DocomentData,setDocomentData]=useState()
            let form=new FormData()
            let [docomentNameToggle,setdocomentNameToggle]=useState(false)
            let [docomentName,setdocomentName]=useState(docomentGetData?.docoment?.name)
            let [DocomentNameUpdateFnc,{data:DocomentNameUpdateData}]=useDocomentNameUpdateMutation()
            console.log(docomentName);
            
   let [updateDocoment,{data}]=useUpdateDocomentMutation()  
   useEffect(()=>{
    let form=new FormData()
    form.append("docomentID",params?.id)
    DocomentGetFnc(form)
   
   },[params?.id])
   
  useEffect(() => {
    setdocomentName(docomentGetData?.docoment?.name)
    if (!editorRef.current) {
      const editor =editorRef.current= new EditorJS({
        holder: 'editorjs',
        autofocus: true,
        tools: {
            header: {
      class: Header,
      config: {
        placeholder: 'Enter a header',
        levels: [1,2, 3,4,5],
        defaultLevel: 3,
        
      }
    },
    List: {
      class: EditorjsList,
      inlineToolbar: true,
      config: {
        defaultStyle: 'unordered'
      }},
    //   image: {
    //   class: ImageTool,
    //   config: {
    //     uploader:{
    //                 uploadByFile:async(image)=>{
                     
                     
                      
            
                        
    //                return   {
    //                     success : 1,
                        
    //                    file: {
                        
    //                         url : URL.createObjectURL(image),
    //                         image
                            
    //                         // ... and any additional fields you want to store, such as width, height, color, extension, etc
    //                     },
                        
    //                 }
                    
    //                 }
    //               },
                  
    //   }
    // },
  

     table: {
      class: Table,
      inlineToolbar: true,
      config: {
        rows: 2,
        cols: 3,
        maxRows: 5,
        maxCols: 5,
      },
      
    },
    // "List": {
    //     
    //   }
        }, // 👈 you can add tools like header, list, etc.
        placeholder: 'Type your content here...',
        onReady: () => {
          editorRef.current = editor;
        },
        onChange: async () => {
          const content = await editor.saver.save();
          setDocomentData(content)
 
        },
        
         data:docomentGetData?.docoment?.content[0]
      });
      
      
    }

    // Cleanup on unmount
    return () => {
      if (editorRef.current?.destroy) {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, [docomentGetData?.docoment?.content[0]]);
        
  console.log(docomentGetData?.docoment?.name);
  
  
  let UpdateDocomentBtn=()=>{
    
  
    
        
        form.append("docomentId",params?.id)
        form.append("content",JSON.stringify(DocomentData))
        
       
      updateDocoment(form)

    
  }
   let [logoutApiFnc,{data:LogoutData}]=useLogoutUserMutation()
  
  return (
    <div onDoubleClick={()=>setdocomentNameToggle(false)}>
       <div className='bg-[#F8F6F4] py-4 h-screen pl-4 pb-10 '>
    <div className=' flex   justify-center w-full '>
        <span className=' mr-5'>
          <Input className={`md:w-[400px] h-[30px]  `}  placeholder={`search something`} />
        </span>
     <DropdownMenu >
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
    <div className='flex gap-x-3 mt-5'>
      <div>
        <Sidebar/>
      </div>
      <div className='bg-white w-full rounded-lg shadow-md  border flex'>
      <div className={`relative ${Rigth_Side_home_Page_ToggleUseslector==true?"block":"hidden"}`}>
      <RigthSideHomePage/>
      
      </div>
     <div className='px-8 pt-5 w-full'>
      <div className='border-b w-full flex items-center justify-between'>
      <div className='flex gap-x-2 w-fit cursor-pointer' onClick={()=>docomentGetData?.docoment?.creater?._id==LoginUser?.workSpace?._id?setdocomentNameToggle(true):""}>
        <span><FileSpreadsheet className={`font-semibold ${docomentNameToggle==false?"block size-5":"hidden"}`}/></span>
        <h3 className={`font-semibold select-none ${docomentNameToggle==false?"block":"hidden"}`}>{docomentGetData?.docoment?.name}</h3>
        <Input className={`font-semibold ${docomentNameToggle==true?"block":"hidden"}` } value={docomentName} onChange={(e)=>setdocomentName(e.target.value)}/>
        <Button onClick={()=>{
          let form=new FormData()
          form.append("name",docomentName)
          form.append("docomentId",params?.id)
          DocomentNameUpdateFnc(form)
          setdocomentNameToggle(false)
        }} className={`font-semibold cursor-pointer ${docomentNameToggle==true?"block":"hidden"}` }>Done</Button>
      </div>
      
<div className='  '>

<div className='flex gap-x-5 z-50 pb-2 items-center'>
  {docomentGetData?.docoment?.creater?._id==LoginUser?.workSpace?._id?<AlldocomentMember docomentGetData={docomentGetData} id={params?.id}/>:""}
  <Button className={`cursor-pointer w-[100px] h-[30px]`} onClick={()=>UpdateDocomentBtn()}>Save</Button>
  {docomentGetData?.docoment?.creater?._id==LoginUser?.workSpace?._id?<SingleDocoment boardId={params?.id} />:""}
{docomentGetData?.docoment?.creater?._id==LoginUser?.workSpace?._id?<AddmemberDocoment id={params?.id}/>:""}

</div>
      </div>
   
      </div>     
      <div id="editorjs" className="border rounded p-4 min-h-[300px] mt-3 " />
      
     </div>
      </div>
    </div>
    </div>
    </div>
  )
        
        
        
}

export default page