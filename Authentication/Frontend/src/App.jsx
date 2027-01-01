import React from 'react'
import { Routes,Route } from 'react-router-dom'
import SignUp from './pages/SignUp'
import Login from './pages/Login'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path ='/signUp' element = {<SignUp/>}/>
        <Route path ='/login' element = {<Login/>}/>
        {/* <Route path ='*' element = {<Login/>}/> */}

      </Routes>
    </div>
  )
}

export default App
