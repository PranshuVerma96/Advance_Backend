import express from "express"
import cors from 'cors'

let app = express();
const port = 3000

// middleware 
app.use(express.json())

// custom middleware
// like that allow all origin
// app.use(cors())
// app.use(cors({
//     origin: "http://localhost:5173"
// }));

// allow some specif 

// app.get("/",(req,res)=>{
//   res.json({
//     "name" : "Pranshu",
//     "age" : 34
//   })
// // }

app.get('/' , (req , res)=>{
  console.log(req.get("user-agent"));
  res.set("x-username","pranshu")
  console.log(req.headers);
  res.removeHeader("date")
  res.removeHeader("x-powered-by")
   res.send('hello from simple server :)')

})
// let password = "12345"

// app.use((req,res,next)=>{
//   if(req.body.pass != password){
//     res.send("password not matched")
//   }
//   next()
// })
// app.post('/',(req,res)=>{
  
//   console.log(req.body);
//   res.status(200).send({success : true})
  
// })



  




app.listen(3000,()=>{
  console.log('server is stared ');
  
})