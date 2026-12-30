import express from "express"
import mongoose, { trusted } from "mongoose"
import dns, { setServers } from 'dns'

import User from "./models/user.model.js"


const app = express()
setServers([
  '1.1.1.1',
  '8.8.8.8'
])

const port = 3000
const mongoURL = "mongodb+srv://erpranshuverma68_db_user:pranshu123@cluster0.mox1o8v.mongodb.net/virtualCode"

// middle ware 
app.use(express.json());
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

app.get('/read/:username' , async (req,res)=>{
  try {
    const users = await User.findOne({username : req.params.username});
    // res.status(200).json({message : 'successfully'});
    res.status(200).json(users)
  } catch (error) {
    return res.status(400).json({message:error})
    
  }
})

app.get('/read',async (req,res)=>{
  try {
    const users = await User.find({$and : [{age : {$gt : 18}}, {name : {$ne : "Pranshu"}}]});
    res.status(200).json(users)
  } catch (error) {
    return res.status(400).json(error.message , "User not found")
    
  }
})
app.post("/create",async (req,res)=>{
  try {
    let {name,age,email, username} = req.body;
   const user =  await User.create({
      name,
      age,
      email,
      username
    })
    res.status(201).json({message : "User created"});

  } catch (error) {
    res.status(400).json({
      message : error.message
    })
    
  }
})

app.put('/update/:id',async(req,res)=>{
  try {
    let {name,age} = req.body;
    let {id} = req.params;
    let user = await User.findByIdAndUpdate(id , {name,age},{new : true});

    res.status(200).json(user)
  } catch (error) {
    return res.status(400).json(error.message)
    
  }

})

app.put("/update",async (req,res)=>{
  try {
    let {name, age, email} = req.body
    let user = await User.updateOne({email},{name : age},{new : true})
    res.status(200).json({message : "every thing is fine "})
  } catch (error) {
    res.status(400).json({message : error.message})
    
  }
})

app.delete('/delete/:id',async (req,res)=>{
  try {
    let id = req.params.id
    let user = await User.findByIdAndDelete(id)
    res.status(200).json(user)
  } catch (error) {
    res.send({message : 'User not found'})
  }
})
app.listen(port,()=>{
  connectDB()
  console.log(`server started successfully ${port}`);
  
})