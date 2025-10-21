import React,{useState,useContext} from 'react'
import UserContext from '../context/UserContext'


const Login = () => {

    const [username,SetUsername]= useState('')
    const [password,setPasssword]=useState('')


    const {setUser} =useContext(UserContext)


    function handlesubmit(e){
        e.preventDefault()
        setUser({username,password})
    }
  return (
    <div>
        <h2>Login</h2>
        <input value={username}
        onChange={(e)=>{SetUsername(e.target.value)}}
        type="text" placeholder='Username' />
        <input
        value={password}
        onChange={(e)=>{setPasssword(e.target.value)}}
         type="text" placeholder='Password' />
       <button onClick={handlesubmit} >Submit</button>

    </div>
  )
}

export default Login