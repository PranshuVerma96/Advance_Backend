import express from "express"
import mongoose from "mongoose"
import dns, { setServers } from 'dns'


const app = express()
setServers([
  '1.1.1.1',
  '8.8.8.8'
])

const port = 3000
const mongoURL = "mongodb+srv://erpranshuverma68_db_user:pranshu123@cluster0.mox1o8v.mongodb.net/virtualCode"

// connect to mongoose
const connectDB = async ()=>{
  try{
   await mongoose.connect(mongoURL)
   console.log("Db Connected");
   
  }catch(error){
    console.log(error , "db error");
    

  }
}

app.get("/",(req,res)=>{
  res.send("Hellow");
})

app.listen(port,()=>{
  connectDB()
  console.log(`server started successfully ${port}`);
  
})