import dotenv from "dotenv"
import dns from 'dns'

dotenv.config();
import express from "express"
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from 'cors'

let app = express()
let port = process.env.PORT || 4000


dns.setServers([
  '4.4.4.4',
  '8.8.8.8'
])
// midlleware 
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin :"http://localhost:5173",
  credentials:true
}))

// routes
app.use('/api',authRouter);


app.listen(port,()=>{
  connectDB()
  console.log(`server is started on port ${port}`);
  
})