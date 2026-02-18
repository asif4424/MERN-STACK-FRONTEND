import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './Home';
import Courses from './Courses';
import About from './About';
import Assignments from './Assignments';
import Nav from './Nav';
import Buy from './Enroll';
import Login from './Login';
import Rregister from './Rregister';
import Certificate from './Certificate';
import Enroll from './Enroll';
export const App = () => {
  return (
    <div>
      <Nav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/assig' element={<Assignments/>}/>
        <Route path="/courses" element={<Courses />} />
        <Route path="/enroll/:id" element={<Enroll/>} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/registration' element={<Rregister/>}/>
                <Route path='/certificate' element={<Certificate/>}/>
      </Routes>
    </div>
  )
}
export default App;