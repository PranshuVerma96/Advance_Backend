import dotenv from "dotenv"
dotenv.config()
import express from "express"
import dns, { setServers } from 'dns'
import User from "./models/user.model.js"
import connectDB from "./config/db.js"
import userRounter from "./routes/user.routes.js"


const app = express()
setServers([
  '1.1.1.1',
  '8.8.8.8'
])

const port = 3000

// middle ware 
app.use(express.json());

app.use('/',userRounter);



app.listen(port,()=>{
  connectDB()
  console.log(`server started successfully ${port}`);
  
})