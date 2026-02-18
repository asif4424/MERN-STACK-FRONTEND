import React from 'react';
import { Link } from 'react-router-dom';
import './App.css'
import Login from './Login';
import { useState } from 'react';
import {useNavigate } from 'react-router-dom';
const Nav= () => {
    const [variable,setvariable]=useState(1)
    let navigate = useNavigate();
    const Ll = ()=>{
        setvariable(0)
        navigate('/login')
    }
    const Ls = () =>{
        navigate('/registration')
    }
    const ch = ()=>{
        setvariable(1)
        localStorage.setItem("login","false")
        navigate('/')
    }
    const ver =()=>{
        if (localStorage.getItem("login")=="false"){
            alert("Login....")
            navigate('/')
        }
        else{
            navigate('/assign')
        }
    }
  return (
    <nav className="navbar">
      <div className="navbar-left">
       <img src="a.png" alt="logo" className="logo" width='50px'/>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/courses">Courses</Link></li>
          <li><Link  to="/assig"onClick={ver}>Assignments</Link></li>
        </ul>
      </div>
      {variable==1?<div className="navbar-right">
        <button className="btn login" onClick={Ll}>Login</button>
        <button className="btn signup" onClick={Ls}>Sign Up</button>
      </div>:
      <button onClick={ch}>Log Out</button>
}
    </nav>
  );
};

export default Nav;
