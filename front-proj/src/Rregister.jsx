import { useState } from 'react'
import axios from 'axios'
import Home from './Home'
import { useNavigate } from "react-router-dom";
const Rregister = () => {
    let navigate = useNavigate();
    const [name,setname]=useState('')
    const [email,setemail]=useState('')
    const [password,setpassword]=useState('')
    const [a,seta]=useState("")
    const store=async(e)=>{
        e.preventDefault()
        console.log(username)
        console.log(email)
        console.log(password)
        try{
            const res = await axios.post("http://localhost:5000/api/register",{name,email,password})
            if(res.status==200){
                alert("Registration Successful")
                seta("red")    
            }

        }
        catch(err){
            if (err.status==400){
                alert("user present")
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
        <h1>Registration Form</h1>
        <label>Username</label>
      <input type="text" placeholder='Enter your name' onChange={(e)=>{setname(e.target.value)}} required></input>
      <br/>
      <label>email</label>
      <input type="text" placeholder='Enter your email' onChange={(e)=>{setemail(e.target.value)}} required></input>
      <br/>
      <label>password</label>
      <input type="text" placeholder='Enter your password' onChange={(e)=>{setpassword(e.target.value)}} required></input>
      <br/>
      <button type='submit'>Register</button>
      <br></br>
    </form>
          <a  href='./Login'>Already Have an Account? LOG IN</a>

    </div>
    {a==='red' && (
        // <Home/>
        navigate('/Login')
    )}
    </div>
  )
}

export default Rregister