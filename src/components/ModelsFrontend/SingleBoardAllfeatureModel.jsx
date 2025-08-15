"use client"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"
import { Ellipsis, Settings } from "lucide-react"
import { DropdownMenuSeparator } from "../ui/dropdown-menu"
import React from "react"
import { useDeleteBoardMutation } from "@/Config/redux/api"
import { useRouter } from 'next/navigation'
import { useSelector } from "react-redux"

export function SingleBoardAllfeatureModel({boardId,BoardmemberData}) {
          let LoginUser=useSelector((state)=>state?.UserSlice?.LoginUserInitialState)
          console.log(LoginUser);
          console.log(BoardmemberData);
          
          
    let router=useRouter()
     const [showStatusBar, setShowStatusBar] = React.useState(false)
     let [DeleteBoardApiFnc,{data:DeleteBoardData}]=useDeleteBoardMutation()
     let DeleteBoardBtn=()=>{
        let form=new FormData()
        form.append("boardId",boardId)
        DeleteBoardApiFnc(form)
        router.replace("/")
     }
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger><Settings className='cursor-pointer'/></MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={()=>DeleteBoardBtn()} className={`${BoardmemberData?.
findBoard?.admin?._id==LoginUser?.workSpace?._id?"block":"hidden"}`}>
            Delete Board <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
        
        </MenubarContent>
      </MenubarMenu>

  <MenubarMenu>
        <MenubarTrigger>Filter</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem>Always Show Bookmarks Bar</MenubarCheckboxItem>
          <MenubarCheckboxItem checked={showStatusBar}>
            Always Show Full URLs
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>
            Reload <MenubarShortcut>⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled inset>
            Force Reload <MenubarShortcut>⇧⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>Toggle Fullscreen</MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>Hide Sidebar</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      
        
   
     
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem>Always Show Bookmarks Bar</MenubarCheckboxItem>
          <MenubarCheckboxItem checked>
            Always Show Full URLs
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>
            Reload <MenubarShortcut>⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled inset>
            Force Reload <MenubarShortcut>⇧⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>Toggle Fullscreen</MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>Hide Sidebar</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Profiles</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value="benoit">
            <MenubarRadioItem value="andy">Andy</MenubarRadioItem>
            <MenubarRadioItem value="benoit">Benoit</MenubarRadioItem>
            <MenubarRadioItem value="Luis">Luis</MenubarRadioItem>
          </MenubarRadioGroup>
          <MenubarSeparator />
          <MenubarItem inset>Edit...</MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>Add Profile...</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
