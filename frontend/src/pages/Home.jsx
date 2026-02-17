import React from 'react'
import { userDataContext } from '../context/userDataContext'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';





function Home() {
  const{userData,serverUrl,getGeminiResponse,setUserData}=React.useContext(userDataContext);
  const navigate=useNavigate();
  const [isListening, setIsListening] = React.useState(false);
  const isSpeakingRef=React.useRef(false);
  const recognitionRef=React.useRef(null);
  const isRecognitionSetUp=React.useRef(false);
  const isProcessingRef=React.useRef(false);
  const timeoutRef=React.useRef(null);
  const synth=window.speechSynthesis;



  const handleLogout=async()=>{
    try {
      await axios.get(`${serverUrl}/api/auth/logout`,{withCredentials:true});
      setUserData(null);
      navigate("/signin");

    } catch (error) {
      setUserData(null);
      console.log(error);
    }

  }
  const speak= (text, callback)=>{
    if ('speechSynthesis' in window) {
      const utterance=new SpeechSynthesisUtterance(text);
      synth.speak(utterance);
      utterance.lang='en-US';
      isSpeakingRef.current = true;
      if (callback) {
        utterance.onend = () => {
          isSpeakingRef.current = false;
          callback();
        };
      } else {
        utterance.onend = () => {
          isSpeakingRef.current = false;
        };
      }
    } else {
      console.log('Speech synthesis not supported');
      if (callback) callback();
    }
  }
  const handleCommand=(data)=>{
    console.log('Assistant Response:', data);
    const {type,userInput,response}=data;
    if(type==='google_search'){
      const query=encodeURIComponent(userInput);
      speak(response, () => window.open(`https://www.google.com/search?q=${query}`,'_blank'));
    } else if(type==='youtube_search' || type==='youtube_play'){
      const query=encodeURIComponent(userInput);
      speak(response, () => window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank'));
    } else if(type==='calculator_open'){
      speak(response, () => window.open(`https://www.online-calculator.com/`,'_blank'));
    } else if(type==='instagram_open'){
      speak(response, () => window.open(`https://www.instagram.com/`,'_blank'));
    } else if(type==='facebook_open'){
      speak(response, () => window.open(`https://www.facebook.com/`,'_blank'));
    } else if(type==='weather-show'){
      speak(response, () => window.open(`https://www.weather.com/`,'_blank'));
    } else {
      speak(response);
    }





  }
  React.useEffect(() => {
    if (!userData || isRecognitionSetUp.current) return;
    isRecognitionSetUp.current = true;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = true;
    recognitionRef.current = recognition;
    const isRecognizingRef = { current: false };

    const safeRecognition = () => {
      try {
        if (!isSpeakingRef.current && !isRecognizingRef.current && !isProcessingRef.current) {
          recognition.start();
          setIsListening(true);
          isRecognizingRef.current = true;
          console.log('Speech recognition started');
        }
      } catch (error) {
        if (error.name !== "InvalidStateError") {
          console.error('Error starting recognition:', error);
        }
      }
    };

    recognition.onend = () => {
      console.log('Speech recognition ended');
      isRecognizingRef.current = false;
      setIsListening(false);
      if (!isSpeakingRef.current && !isProcessingRef.current) {
        timeoutRef.current = setTimeout(() => safeRecognition(), 500);
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      isRecognizingRef.current = false;
      setIsListening(false);
      if (event.error !== "aborted" && !isSpeakingRef.current && !isProcessingRef.current) {
        timeoutRef.current = setTimeout(() => safeRecognition(), 500);
      }
    };

    recognition.onresult = async (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript.trim();
      console.log("heard:", transcript);
      if (transcript.toLowerCase().includes(userData.assistantName.toLowerCase()) && !isProcessingRef.current) {
        isProcessingRef.current = true;
        recognition.stop();
        isRecognizingRef.current = false;
        setIsListening(false);
        try {
          const data = await getGeminiResponse(transcript);
          handleCommand(data);
        } catch (error) {
          console.error('Error processing command:', error);
        } finally {
          isProcessingRef.current = false;
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
          setTimeout(() => safeRecognition(), 1000);
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (isListening) {
          recognition.stop();
          setIsListening(false);
        }
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
      } else {
        if (!isListening && !isProcessingRef.current) {
          safeRecognition();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    safeRecognition();

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (isListening) {
        recognition.stop();
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      isRecognitionSetUp.current = false;
    };
  }, [userData, getGeminiResponse]);
  return (
    <div className='w-full h-screen  flex justify-center items-center flex-col gap-[20px] gap' style={{ background: 'linear-gradient(to top, black, #02023d)' }}>
      <button 
          type='submit' 
          className='min-w-[150px] cursor-pointer h-[60px] absolute top-[20px] right-[20px] bg-blue-450 rounded-full text-white font-semibold text-[20px] hover:bg-blue-600 transition-colors'
          onClick={handleLogout}
        >
         Log Out
          
        </button>
        <button 
          type='submit' 
          className='min-w-[150px] h-[60px] cursor-pointer  bg-blue-450 rounded-full text-white font-semibold absolute top-[100px] right-[20px] text-[20px] px-[20px] py-[10px] hover:bg-blue-600 transition-colors' 
          onClick={()=>navigate("/customize")}
        >
          Customize Assistant

        </button>
      <div className='w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl'>
        <img src={userData?.assistantImage} alt="assistant" className='h-full object-cover rounded-xl shadow-2xl shadow-blue-500/50'/>
      </div>

      <h1 style={{ color: "white", font:"caption",fontSize:"20px" }}>I'm {userData.assistantName}</h1>

    </div>
  )
}

export default Home;
