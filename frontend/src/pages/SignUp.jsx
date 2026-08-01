import React from 'react';
import bg from "../assets/authbg.jpeg";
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
      className='w-full min-h-screen bg-cover bg-center flex justify-center items-center px-4 py-6' 
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form className='w-full max-w-[500px] bg-[#00000094] backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-5 px-4 py-8 sm:px-6 sm:py-10 rounded-2xl min-h-[560px]'
      onSubmit={handleSignup}>
        <h1 className='text-[28px] sm:text-[30px] font-semibold text-center mb-8 sm:mb-12 text-white'>
          Register to <span className='text-white'>Virtual Assistant</span>
        </h1>

        <input
          type="text"
          placeholder='Enter your Name'
          className='w-full h-[56px] sm:h-[60px] outline-none border-2 border-white bg-transparent placeholder-gray-300 px-4 py-3 rounded-full text-[16px] sm:text-[18px] text-white'
          required onChange={(e)=>setUsername(e.target.value)}value={username}
        />

        <input
          type="email"
          placeholder='Email'
          className='w-full h-[56px] sm:h-[60px] outline-none border-2 border-white bg-transparent placeholder-gray-300 px-4 py-3 rounded-full text-[16px] sm:text-[18px] text-white'
          required onChange={(e)=>setEmail(e.target.value)}value={email}
        />
        <div className='relative w-full'>
          <input
            type={showPassword ? "text" : "password"}
            placeholder='Password'
            className='w-full h-[56px] sm:h-[60px] outline-none border-2 border-white bg-transparent placeholder-gray-300 px-4 pr-14 py-3 rounded-full text-[16px] sm:text-[18px] text-white'
            required onChange={(e)=>setPassword(e.target.value)}value={password}
            autoComplete="current-password"
          />
          <button
            type="button"
            className='absolute right-5 top-1/2 -translate-y-1/2 text-[22px] text-white'
            onClick={()=>setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <IoIosEyeOff /> : <IoMdEye />}
          </button>
        </div>
        {err.length>0 && <p className='text-[15px] sm:text-[16px] text-red-500 text-center'>
          {err}</p>}

        <button 
          type='submit' 
          className='min-w-[150px] w-full sm:w-auto px-8 h-[56px] sm:h-[60px] bg-blue-450 rounded-full text-white font-semibold text-[18px] sm:text-[20px] hover:bg-blue-600 transition-colors disabled:opacity-80' disabled={loading}
        >
          {loading ? 'Signing Up...' : ' Sign Up'}
        </button>
        <p className='text-[16px] sm:text-[18px] cursor-pointer text-white text-center' onClick={()=>navigate("/signin")}>
          Already have an account ? <span className='text-white'>
            Sign In
          </span>
        </p>
      </form>
    </div>
  );
}

export default SignUp;
