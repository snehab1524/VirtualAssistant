import React from 'react';
import bg from "../assets/authBg.jpeg";
import { IoMdEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { userDataContext } from '../context/userDataContext';


import axios from 'axios';

function SignUp() {
  const [showPassword, setShowPassword] = React.useState(false);
  const{serverUrl,setUserData}=React.useContext(userDataContext);
  
 
  const[username,setUsername]=React.useState("");
  const[email,setEmail]=React.useState("");
   const[loading,setLoading]=React.useState(false);
  const[password,setPassword]=React.useState("");
  const[err,setErr]=React.useState("");
  const navigate=useNavigate();
  

  const handleSignup=async(e)=>{
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      let result=await axios.post(`${serverUrl}/api/auth/signup`,{
        username,email,password
    } ,{withCredentials:true})
    setUserData(result.data);
    setLoading(false);
    navigate("/customize");

  }catch (error) {
    console.log(error)
    setUserData(null);
    setLoading(false);
    setErr(error.response.data.message);

      
    }
  }
  
  return (
    <div 
      className='w-full h-[100vh] bg-cover flex justify-center items-center ' 
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form className='w-[90%] h-[600px] max-w-[500px] bg-[#00000094] backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-[20px] px-[20px] '
      onSubmit={handleSignup}>
        
        <h1 className='text-[30px] font-semibold mb-[100px]' style={{color: 'white'}}>
          Register to <span style={{color: 'steelblue'}}>Virtual Assistant</span>
        </h1>

        <input
          type="text"
          placeholder='Enter your Name'
          className='w-full h-[60px] outline-none border-2 border-white bg-transparent placeholder-gray-300 px-[10px] py-[10px] rounded-full text-[18px]'
          required onChange={(e)=>setUsername(e.target.value)}value={username}
          style={{color: 'white'}}
        />

        <input
          type="email"
          placeholder='Email'
          className='w-full h-[60px] outline-none border-2 border-white bg-transparent placeholder-gray-300 px-[10px] py-[10px] rounded-full text-[18px]'
          required onChange={(e)=>setEmail(e.target.value)}value={email}
          style={{color: 'white'}}
        />
        <input
          type={showPassword ? "text" : "password"}
          placeholder='Password'
          className='w-full h-[60px]  outline-none border-2 border-white bg-transparent placeholder-gray-300 px-[10px] py-[10px] rounded-full text-[18px]'
          required onChange={(e)=>setPassword(e.target.value)}value={password}
          style={{color: 'white'}}
          autoComplete="current-password"
        />
       
        <div className='w-full flex justify-end pr-[50px] -mt-[70px] mb-[40px]'>
           {!showPassword && <IoMdEye className='text-[22px]  cursor-pointer' style={{color: 'white'}} onClick={()=>setShowPassword(true)} />}

        </div>
         <div className='w-full flex justify-end pr-[50px] -mt-[60px] mb-[30px]'>
           {showPassword &&  <IoIosEyeOff  className='text-[22px]  cursor-pointer' style={{color: 'white'}} onClick={()=>setShowPassword(false)} />}

        </div>
        {err.length>0 && <p  style={{color: 'red'}} className=' text-[16px] mb-[10px]'>
          {err}</p>}

        
        <button 
          type='submit' 
          className='min-w-[150px] h-[60px]  bg-blue-450 rounded-full text-white font-semibold text-[20px] hover:bg-blue-600 transition-colors' disabled={loading}
        >
          {loading ? 'Signing Up...' : ' Sign Up'}
         
          
        </button>
        <p className='text-[18px] cursor-pointer 'onClick={()=>navigate("/signin")} style={{color:'white'}}> Already have an account ? <span className='' style={{color:'steelblue'}}>Sign In</span></p>
      
                
      </form>
    </div>
  );
}

export default SignUp;