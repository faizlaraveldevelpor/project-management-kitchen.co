"use client"
import AddmemberDocoment from '@/components/ModelsFrontend/AddmemberDocoment'
import { SingleDocoment } from '@/components/ModelsFrontend/SingleDocoment'
import RigthSideHomePage from '@/components/RigthSideHomePage'
import Sidebar from '@/components/Sidebar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useGetDocomentMutation } from '@/Config/redux/api'
import { Dot, FileSpreadsheet } from 'lucide-react'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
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
import { useRouter } from 'next/navigation'

function page({params}) {
  let router=useRouter()
      let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
  
      let [DocomentGetFnc,{data:docomentGetData}]=useGetDocomentMutation()
  console.log(LoginUser);
  
          let Rigth_Side_home_Page_ToggleUseslector=useSelector((state)=>state?.ToggleSlice?.Rigth_Side_home_Page_Toggle_Initial_State)
  useEffect(()=>{
      let form=new FormData()
      form.append("docomentID",params?.id)
      DocomentGetFnc(form)
  
     },[params?.id])

    //  let checkViewer=docomentGetData?.docoment?.viewer?.some((data)=>data?._id?.toString()==LoginUser?.workSpace?._id?.toString())
    // console.log(checkViewer);
    
     let [logoutApiFnc,{data:LogoutData}]=useLogoutUserMutation()
    
 
    
  return (
    <div >
           <div className='bg-[#F8F6F4] py-4 h-screen pl-4 pb-10 '>
        <div className=' flex   justify-center w-full '>
            <span className=' mr-5'>
              <Input className={`md:w-[400px] h-[30px]  `}  placeholder={`search something`} />
            </span>
            <DropdownMenu>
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
          <div className=' w-full flex items-center justify-between'>
          <div className='flex gap-x-2 w-fit'>
            <span><FileSpreadsheet className='size-5'/></span>
            <h3 className='font-semibold'>{docomentGetData?.docoment?.name}</h3>
          </div>
       
          </div>     
          <div  className="border rounded p-4 min-h-[300px] mt-3 flex flex-col gap-y-3 " >
          
            {
            docomentGetData?.docoment?.content[0]?.blocks?.map((data,i)=>{
              if (data?.type=="paragraph") {
                return(
                  <div className='ml-3'>
                  <p>{data?.data?.text}</p>
                  </div>
                )
              }
              if (data?.type=="header") {
                return(
                  <div className='ml-3'>
                  {data?.data?.level==1?<h1 className=''>{data?.data?.text}</h1>:""}
                  {data?.data?.level==2?<h2 className=''>{data?.data?.text}</h2>:""}
                  {data?.data?.level==3?<h3 className=''>{data?.data?.text}</h3>:""}
                  {data?.data?.level==4?<h4 className=''>{data?.data?.text}</h4>:""}
                  {data?.data?.level==5?<h5 className=''>{data?.data?.text}</h5>:""}



                  </div>
                )
              }
              
              
              
              
              if (data?.type=="List") {
                return(
                  <div className=''>
                  <div className=''>
                    {data?.data?.style=="unordered"?data?.data?.items?.map((data,i)=>{
                    return(
                      <>
                      <div className='flex '>
                        
                          <Dot className=''/>
                          <li className='list-none'>{data?.content}</li>
                        
                       
                      </div>
                      </>
                    )
                  }):""}
                  {data?.data?.style=="ordered"?data?.data?.items?.map((data,i)=>{
                    return(
                      <div className='flex gap-x-3 ml-3'>
                        
                          <p>{i+1}</p>
                          <li className='list-none'>{data?.content}</li>
                        
                       
                      </div>
                    )
                  }):""}
                  {data?.data?.style=="checklist"?data?.data?.items?.map((data,i)=>{
                    return(
                      <div className='flex items-center ml-2 gap-x-3'>
                        
                          
                          <Input type={`checkbox`} className={`w-[15px]`} checked={data?.meta?.checked==true?true:false}/>
                          <li className='list-none'>{data?.content}</li>
                        
                       
                      </div>
                    )
                  }):""}
                  </div>
                  </div>
                   
                )
                
              }
              if (data?.type=="table") {
                console.log(data?.data?.content[0]);
                return(
                  <>
                
                   <Table className={`w-full`}>
                  
                 <TableHeader className={`${data?.data?.withHeadings==true?"block w-full":"hidden"}`}>
                  <div>
                    <TableRow className={`w-[300px]`}>
                    {
                      data?.data?.content[0]?.map((data,i)=>{
                        return(
                          <>
                          <TableHead className={`w-[300px]`}>{data}</TableHead>
                          </>
                        )
                      })
                    }
                    </TableRow>
                  </div>
                 </TableHeader>
                 <TableBody className={`w-[300px]`}>
                  <TableRow className={`${data?.data?.withHeadings==false?"block w-fit":"hidden"}`}>
                  {
                      data?.data?.content[0]?.map((data,i)=>{
                        return(
                          <>
                          <TableCell className={`w-[300px]`}>{data}</TableCell>
                          </>
                        )
                      })
                    }
                  </TableRow>
                {  data?.data?.content?.map((data,i)=>{
                  console.log(data);
                  
                  return(
                    <>
                    <TableRow className={i==0?"hidden":"block w-fit "}>
                      {
                        data?.map((data,i)=>{
                          return(
                            <>
                            <TableCell className={` w-[300px]`}>{data}</TableCell>
                            </>
                          )
                        })
                      }
                    </TableRow>
                    </>
                  )
                })}
                 </TableBody>
                </Table>
                  </>
                )
               
              }
              
            })
          }

        
                    </div>
         </div>
          </div>
        </div>
        </div>
        </div>
  )
}

export default page