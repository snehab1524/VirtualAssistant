import React from 'react';
import bg from "../assets/authbg.jpeg";
import { useNavigate } from 'react-router-dom';
import { userDataContext } from '../context/userDataContext';
import axios from 'axios';


function SignIn() {
  const [email, setEmail] = React.useState("");
  const[loading,setLoading]=React.useState(false);
  const [password, setPassword] = React.useState("");
   const[err,setErr]=React.useState("");
  const navigate = useNavigate();
  const { serverUrl, setUserData } = React.useContext(userDataContext);

  const handleSignin = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      let result = await axios.post(`${serverUrl}/api/auth/signin`, {
        email, password
      }, { withCredentials: true });
      setUserData(result.data);
     
      setLoading(false);
      navigate("/");
      
    } catch (error) {
      console.log(error);
      setLoading(false);
      setUserData(null);
      setErr(error.response.data.message);
    }
  };

  return (
    <div
      className='w-full min-h-screen bg-cover bg-center flex justify-center items-center px-4 py-6'
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        className='w-full max-w-[500px] bg-[#00000062] backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-5 px-4 py-8 sm:px-6 sm:py-10 rounded-2xl min-h-[560px]'
        onSubmit={handleSignin}
      >
        <h1 className='text-[28px] sm:text-[30px] font-semibold text-center mb-10 sm:mb-16 text-white'>
          SignIn to <span className='text-white'>Virtual Assistant</span>
        </h1>

        <input
          type="email"
          placeholder='Email'
          className='w-full h-[56px] sm:h-[64px] outline-none border-2 border-white bg-transparent placeholder-gray-300 px-4 py-3 rounded-full text-[16px] sm:text-[18px] text-white'
          required
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />

        <input
          type="password"
          placeholder='Password'
          className='w-full h-[56px] sm:h-[64px] outline-none border-2 border-white bg-transparent placeholder-gray-300 px-4 py-3 rounded-full text-[16px] sm:text-[18px] text-white'
          required
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />
        {err.length>0 && <p className='text-[15px] sm:text-[16px] text-red-500 text-center'>
          {err}</p>}

        <button
          type="submit"
          className='min-w-[150px] w-full sm:w-auto px-8 h-[56px] sm:h-[64px] bg-blue-500 text-white font-semibold rounded-full text-[17px] sm:text-[18px] hover:bg-blue-600 transition disabled:opacity-80' disabled={loading}
        >
          {loading ? 'Signing In...' : 'Sign In'} 
        </button>

        <p className='text-[16px] sm:text-[18px] cursor-pointer text-white text-center' onClick={() => navigate("/signup")}>
          Don&apos;t have an account? <span className='text-white'>
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
}

export default SignIn;
