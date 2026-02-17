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
    <div style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        padding: "20px",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to top, black, #030353)",
        position: "relative",
      }}>
        <IoMdArrowRoundBack style={{ color: "white" }}  className='absolute top-[30px] cursor-pointer left-[30px] w-[25px] h-[25px]' 
        onClick={()=>navigate ("/customize")}/>
       <h1
        style={{ color: "white" }}
        
      >
        Enter Your Assistant Name
      </h1>
       <input
          type="text"
          placeholder='Assistant Name e.g. Jarvis'
          className='w-full  max-w-[600px] h-[60px] outline-none border-2 border-white bg-transparent placeholder-gray-300 px-[10px] py-[10px] rounded-full text-[18px]'
          required onChange={(e)=>setAssistantName(e.target.value)}
            value={AssistantName}
          style={{color: 'white'}}
        /> 
        {AssistantName && <button className="min-w-[300px] h-[60px] bg-blue-600 rounded-full text-white font-semibold cursor-pointer text-[20px] mt-[25px]" disabled={loading} onClick={()=>{
        handleUpdateAssistant();

        }}>
          {!loading ? "Create Your Assistant" : "Loading..."}

         
        </button>}
        

      
      
    </div>
  )
}

export default Customize2
