import { NextResponse, NextRequest } from 'next/server'
import { cookies } from 'next/headers'
import JWT from 'jsonwebtoken'
// This function can be marked `async` if using `await` inside
export async function middleware(request) {
  let CookieCheck=await cookies()
     let cookieGet= CookieCheck.get("user")
     console.log(cookieGet);
     
     if (cookieGet?.name=="user") {
      if (!cookieGet?.value) {
          return "your are not login"
      }
      
     }else{
              return NextResponse.redirect(new URL('/login', request.url))

     }
   
// let Decode= await JWT.verify(cookieGet.value,process.env.Token)
//  if (!Decode?.id) {
//     return "your are not login"
//  }else{
// return NextResponse.redirect(new URL('/login', request.url))
//  }

}
 
export const config = {
  matcher: ['/','/api/getworkspace','/boards/:path*']}
