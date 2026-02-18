import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import Home from './Home'
import { useNavigate } from "react-router-dom";

const Login = () => {
            

  let navigate = useNavigate();
    const [email,setemail]=useState('')
    const [password,setpassword]=useState('')
    const [a,seta]=useState("")
    const store=async(e)=>{
        e.preventDefault()
        console.log(email)
        console.log(password)
        try{
            const res = await axios.post("http://localhost:5000/api/login",{email,password})
            if(res.status==200){
                alert("Login Successful")
                seta("red")
                localStorage.setItem("email",setemail)
                localStorage.setItem("login","true")
            }

        }
        catch(err){
            if (err.status==400){
                alert("No User Found")
            }
            else{
                alert("Something went wrong")
            }
        }
    }

  return (
    <div className="whole">
    <div className="main">
        
    <form onSubmit={store}>
        <h1>Login Form</h1>
        <label>Username</label>
      <input type="text" placeholder='Enter your name' onChange={(e)=>{setemail(e.target.value)}} required></input>
      <br/>
      <label>password</label>
      <input type="text" placeholder='Enter your password' onChange={(e)=>{setpassword(e.target.value)}} required></input>
      <br/>
      <button type='submit'>Register</button>
    </form>
    </div>
    {a==='red' && (
        // <Home/>
        navigate('/')
    )}
    </div>
  )
}

export default Login