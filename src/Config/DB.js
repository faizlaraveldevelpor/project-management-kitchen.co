import mongoose from "mongoose"
export let DB=async()=>{
await mongoose.connect(process.env.DB_URL)
console.log(process.env.DB_URL);

console.log("DB is connected");

}