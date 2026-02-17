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
      className='w-full h-[100vh] bg-cover flex justify-center items-center'
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        className='w-[90%] h-[600px] max-w-[500px] bg-[#00000062] backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-[20px] px-[20px]'
        onSubmit={handleSignin}
      >

        <h1 className='text-[30px] font-semibold mb-[120px]' style={{color: 'white'}}>
          SignIn to <span style={{color:'steelblue'}}>Virtual Assistant</span>
        </h1>

        <input
          type="email"
          placeholder='Email'
          className='w-full h-[80px]   outline-none border-2 border-white bg-transparent  placeholder-gray-300 px-[10px] py-[10px] rounded-full text-[18px]'
          style={{color: 'white'}}
          required
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />

        <input
          type="password"
          placeholder='Password'
          className='w-full h-[80px]  mb-[120px] outline-none border-2 border-white bg-transparent placeholder-gray-300 px-[10px] py-[10px] rounded-full text-[18px]'
          style={{color: 'white'}}
          required
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />
        {err.length>0 && <p  style={{color: 'red'}} className=' text-[16px] mb-[10px]'>
          {err}</p>}

        <button
          type="submit"
          className='min-w-[150px] h-[80px]  bg-blue-500 text-white font-semibold rounded-full text-[18px] hover:bg-blue-600 transition' disabled={loading}
        >
          {loading ? 'Signing In...' : 'Sign In'} 
          
          
        </button>

        <p className='text-[18px] cursor-pointer' onClick={() => navigate("/signup")} style={{color:'white'}}>
          Don't have an account? <span className='' style={{color:'steelblue'}}>Sign Up</span>
        </p>

      </form>
    </div>
  );
}

export default SignIn;
