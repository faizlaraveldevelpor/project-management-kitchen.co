import bycript from 'bcryptjs'
export let PasswordHash=async(password)=>{
let passwordHash=await bycript.hash(password,10)
return passwordHash
}
export let passwordCompare=async (PlainPassword,hashPassword)=>{
   let comparePassword= await bycript.compare(PlainPassword,hashPassword)
   return comparePassword
}