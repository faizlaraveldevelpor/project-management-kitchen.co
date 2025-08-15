"use server"
import { PasswordHash } from '@/Config/PasswordHash';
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
 if (!User_data.get("name")) {
   return NextResponse.json({success:false,"message":"please write name"})
 }
 let password=await PasswordHash(User_data.get("password"))
 await DB()
 let User_crated=await UserModel.create({name:User_data.get("name"),password:password,email:User_data.get("email")})
 let Token=await JWT.sign({id:User_crated._id},process.env.TOKEN,{expiresIn:"1d"})
 cookie.set("user",Token,{maxAge:7 * 24 * 60 * 60 * 1000,httpOnly:true})
 return NextResponse.json({success:true,"message":"user created successfully"})
 
}
