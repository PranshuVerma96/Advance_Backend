import React, { useContext, useState } from 'react'
import profile from "../assets/profile.png"
import { dataContext } from '../context/UserContext'
import axios from 'axios'

const SignUp = () => {
  let {serverUrl} = useContext(dataContext)
  let [firstName , setFirstName] = useState('')
  let [lastName,setLastName] = useState('')
  let [username , setUsername] = useState('')
  let [email , setEmail]= useState('')
  let [password , setPassword] = useState('')

  const handleSignUp = async (e)=>{
    e.preventDefault()
    try {
      let data = await axios.post(serverUrl + "/api/signup" ,{
        firstName,
        lastName,
        userName : username,
        email,
        password
      },{
        withCredentials:true
      }) 
      console.log(data);
      
      
      
    } catch (error) {
      console.log(error.data);
      
       console.log("Message:", error.message);
  console.log("Status:", error.response?.status);
  console.log("Backend:", error.response?.data);
    }


  }

  return (
    <div className='w-full h-[100vh] bg-[#0B1120] flex justify-center items-center' >
    
    <div className='w-[90%] max-w-[400px] h-[600px] bg-[#172554] rounded-xl flex flex-col justify-center items-center gap-[20px]'>

    <h1 className='text-white text-[20px] font-semibold'>Sign Up</h1>
   
    <form className='w-[100%] flex flex-col items-center justify-center gap-[20px]' onSubmit={handleSignUp}>

    <div className='w-[100px] h-[100px] rounded-full bg-white relative overflow-hidden'>
      <img
        src={profile}
        alt="Profile"
        className='w-full h-full object-cover rounded-full border-2'
      />

      <div className='absolute inset-0 bg-black opacity-0 hover:opacity-50 cursor-pointer flex justify-center items-center text-white font-semibold text-[20px]'>+</div>
    </div>

    <div className='w-[80%] h-[50px] flex justify-center items-center gap-[10px]'>
      <input type="text" placeholder='firstName' className='w-[50%] h-[100%] bg-[#F1F5F9] text-[#0F172A] outline-none border-none rounded-lg px-[10px] py-[5px]
      '
       value = {firstName} onChange={(e)=>setFirstName(e.target.value)}
       />
      <input type="text" placeholder='LastName' className='w-[50%] h-[100%] bg-[#F1F5F9] text-[#0F172A] outline-none border-none rounded-lg px-[10px] py-[5px]
        
      '
        value = {lastName} onChange={(e)=>setLastName(e.target.value)}
      />
    </div>

    <input type="text" placeholder='username' className='w-[80%] h-[50px] bg-[#F1F5F9] text-[#0F172A] outline-none border-none rounded-lg px-[10px] py-[5px]'
      value={username} onChange={(e)=>setUsername(e.target.value)}
    />

    <input type="email" placeholder='email' className='w-[80%] h-[50px] bg-[#F1F5F9] text-[#0F172A] outline-none border-none rounded-lg px-[10px] py-[5px]'
    value={email} onChange={(e) => setEmail(e.target.value)}/>

    <input type="password" placeholder='password' className='w-[80%] h-[50px] bg-[#F1F5F9] text-[#0F172A] outline-none border-none rounded-lg px-[10px] py-[5px]'
    value={password} onChange={(e) => setPassword(e.target.value)}
     />

    <button className='px-[25px] py-[10px] bg-[#10B981] hover:bg-[#059669] rounded-lg text-white font-semibold transition-all duration-300 shadow-lg shadow-emerald-500/20 cursor-pointer'>
      Sign Up
    </button>

    </form>
    </div>
     
    </div>
  )
}

export default SignUp