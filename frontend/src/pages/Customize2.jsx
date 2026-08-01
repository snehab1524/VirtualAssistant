import React from 'react'
import { userDataContext } from '../context/userDataContext';
import axios from 'axios';
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';


function Customize2() {
    const {userData,serverUrl,backendImage,selectedImage,setUserData}= React.useContext(userDataContext);
    const[AssistantName, setAssistantName] = React.useState(userData?.assistantName || "");
    const [loading, setLoading] = React.useState(false);
    const navigate=useNavigate();
   
    const handleUpdateAssistant=async()=>{
        setLoading(true);
        try {
            let formData=new FormData();
            formData.append("assistantName",AssistantName);
            if(backendImage){
                formData.append("assistantImage",backendImage);
            }else{
                formData.append("imageUrl",selectedImage);
            }
            const result= await axios.post(`${serverUrl}/api/user/update`,formData,{
                withCredentials:true,
            });
            setLoading(false);
            console.log("Assistant Updated:",result.data);
            setUserData(result.data);
            navigate("/");
                
            
        } catch (error) {
            setLoading(false);
            console.log("Update Assistant Error:",error);
            
        }
    }
  return (
    <div
      className="w-full min-h-screen flex flex-col justify-center items-center px-4 py-6"
      style={{ background: "linear-gradient(to top, black, #030353)" }}
    >
      <IoMdArrowRoundBack style={{ color: "white" }} className='absolute top-[20px] sm:top-[30px] cursor-pointer left-[20px] sm:left-[30px] w-[24px] h-[24px]' 
        onClick={()=>navigate ("/customize")}/>

      <h1 style={{ color: "white" }} className='text-[24px] sm:text-[30px] text-center mb-4'>
        Enter Your Assistant Name
      </h1>

      <input
        type="text"
        placeholder='Assistant Name e.g. Jarvis'
        className='w-full max-w-[600px] h-[56px] sm:h-[60px] outline-none border-2 border-white bg-transparent placeholder-gray-300 px-4 py-3 rounded-full text-[16px] sm:text-[18px] text-white'
        required onChange={(e)=>setAssistantName(e.target.value)}
        value={AssistantName}
      />

      {AssistantName && <button className="min-w-[220px] sm:min-w-[300px] h-[56px] sm:h-[60px] bg-blue-600 rounded-full text-white font-semibold cursor-pointer text-[18px] sm:text-[20px] mt-[25px] px-8" disabled={loading} onClick={()=>{
          handleUpdateAssistant();
        }}>
          {!loading ? "Create Your Assistant" : "Loading..."}
        </button>}
    </div>
  )
}

export default Customize2
