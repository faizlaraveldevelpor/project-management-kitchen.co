import React from 'react'

function DefaultDesign() {
  return (
    <div>
      <div className='bg-[#F8F6F4] py-4 h-screen pl-4 pb-10 '>
    <div className=' flex   justify-center w-full '>
        <span className=' mr-5'>
          <Input className={`w-[400px] h-[30px]  `} placeholder={`search something`}/>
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
      <div>
      <RigthSideHomePage/>
      
      </div>
     <div>
      sfsfsfs
     </div>
      </div>
    </div>
    </div>
    </div>
  )
}

export default DefaultDesign