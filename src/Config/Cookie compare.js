import { cookies } from 'next/headers'
import JWT from 'jsonwebtoken'
export let cookieCheck=async()=>{
     let CookieCheck=await cookies()
   let cookieGet= CookieCheck.get("user")
   if (!cookieGet) {
    return "your are not login"
   }
   if (cookieGet?.name=="user") {
    if (!cookieGet?.value) {
        return "your are not login"
    }
    
   }
 let Decode= await JWT.decode(cookieGet.value,process.env.Token)
 if (!Decode?.id) {
    return "your are not login"
 }
    return Decode
//   CookieCheck.set("user","")

}
