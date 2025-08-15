"use server"
import { passwordCompare, PasswordHash } from '@/Config/PasswordHash';
import { UserModel } from '@/models/UserModel';
import { NextResponse } from 'next/server';
import JWT from 'jsonwebtoken'
import { cookies } from 'next/headers'
import { DB } from '@/Config/DB';
export async function POST(req) {
  let User_data=await req.formData()
  let cookie=await cookies()
 console.log(User_data);
 if (!User_data.get("email")) {
   return NextResponse.json({success:false,"message":"please write email"})
 }
 if (!User_data.get("password")) {
   return NextResponse.json({success:false,"message":"please write password"})
 }
 await DB()
let UserFind=await UserModel.findOne({email:User_data.get("email")})
if (!UserFind) {
return NextResponse.json({success:false,"message":"User not found"})
}
 let password=await passwordCompare(User_data.get("password"),UserFind?.password)
 if (!password) {
    return NextResponse.json({success:false,"message":"Password is not correct"})
 }
  let Token=await JWT.sign({id:UserFind._id},process.env.TOKEN,{expiresIn:"1d"})
 cookie.set("user",Token,{maxAge:7 * 24 * 60 * 60 * 1000,httpOnly:true})
 return NextResponse.json({success:true,"message":"user login successfully"})
 
}
