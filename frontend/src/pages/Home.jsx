import React from 'react'
import { userDataContext } from '../context/userDataContext'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import aiImg from "../assets/ai.gif.mp4";
import userImg from "../assets/user.gif.mp4";
import { FiClock, FiLogOut, FiMenu, FiSettings, FiX } from "react-icons/fi";

function Home() {
  const { userData, serverUrl, getGeminiResponse, setUserData } = React.useContext(userDataContext);
  const navigate = useNavigate();
  const [isListening, setIsListening] = React.useState(false);
  const [userText, setUserText] = React.useState("");
  const [aiText, setAiText] = React.useState("");
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const isSpeakingRef = React.useRef(false);
  const recognitionRef = React.useRef(null);
  const isRecognitionSetUp = React.useRef(false);
  const isProcessingRef = React.useRef(false);
  const hasGreetedRef = React.useRef(false);
  const timeoutRef = React.useRef(null);
  const synthRef = React.useRef(window.speechSynthesis);
  const utteranceRef = React.useRef(null);
  const [isMicEnabled, setIsMicEnabled] = React.useState(true);
  const isMicEnabledRef = React.useRef(true);
  const safeRecognitionRef = React.useRef(null);

  React.useEffect(() => {
    isMicEnabledRef.current = isMicEnabled;
  }, [isMicEnabled]);

  const toggleMic = React.useCallback(() => {
    setIsMicEnabled((prev) => {
      const nextState = !prev;
      isMicEnabledRef.current = nextState;
      if (!nextState) {
        if (recognitionRef.current) {
          recognitionRef.current.stop();
        }
        setIsListening(false);
      } else {
        if (safeRecognitionRef.current) {
          safeRecognitionRef.current();
        }
      }
      return nextState;
    });
  }, []);

  const closeSidebar = React.useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  const toggleSidebar = React.useCallback(() => {
    setIsSidebarOpen((prev) => !prev);
  }, []);

  const handleLogout = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      setUserData(null);
      navigate("/signin");

    } catch (error) {
      setUserData(null);
      console.log(error);
    }

  }
  const speak = (text, callback) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      synthRef.current.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utteranceRef.current = utterance;
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.volume = 1;
      utterance.pitch = 1;

      // Select best English voice if available
      const voices = synthRef.current.getVoices();
      const enVoice = voices.find(voice => voice.lang.startsWith('en-'));
      if (enVoice) {
        utterance.voice = enVoice;
      }

      utterance.onerror = () => {
        console.error('Speech synthesis error');
        isSpeakingRef.current = false;
        if (callback) callback();
      };

      utterance.onend = () => {
        isSpeakingRef.current = false;
        if (callback) {
          if (callback.toString().includes('setAiText')) {
            // Delay clear for non-link callbacks
            setTimeout(() => {
              callback();
            }, 500);
          } else {
            callback();
          }
        }
      };

      isSpeakingRef.current = true;
      synthRef.current.speak(utterance);
    } else {
      console.log('Speech synthesis not supported');
      if (callback) callback();
    }
  }
  const handleCommand = (data) => {
    console.log('Assistant Response:', data);
    if (!data || !data.response) {
      speak("Sorry, I didn't catch that.");
      setAiText("Sorry");
      return;
    }
    const { type, userInput, response } = data;
    setAiText(response); // Show AI gif immediately
    if (type === 'google_search') {
      const query = encodeURIComponent(userInput);
      speak(response, () => window.open(`https://www.google.com/search?q=${query}`, '_blank'));
    } else if (type === 'youtube_search' || type === 'youtube_play') {
      const query = encodeURIComponent(userInput);
      speak(response, () => window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank'));
    } else if (type === 'calculator_open') {
      speak(response, () => window.open(`https://www.online-calculator.com/`, '_blank'));
    } else if (type === 'instagram_open') {
      speak(response, () => window.open(`https://www.instagram.com/`, '_blank'));
    } else if (type === 'facebook_open') {
      speak(response, () => window.open(`https://www.facebook.com/`, '_blank'));
    } else if (type === 'weather-show') {
      speak(response, () => window.open(`https://www.weather.com/`, '_blank'));
    } else {
      speak(response); // Do not clear after speak
    }
  }

  React.useEffect(() => {
    if (userData && !hasGreetedRef.current) {
      hasGreetedRef.current = true;
      const greeting = `Hello ${userData.username || "User"}. How can I help you today?`;
      setAiText(greeting);
      speak(greeting);
    }
  }, [userData]);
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
        if (isMicEnabledRef.current && !isSpeakingRef.current && !isRecognizingRef.current && !isProcessingRef.current) {
          recognition.start();
          setIsListening(true);
          isRecognizingRef.current = true;
        }
      } catch (error) {
        if (error.name !== "InvalidStateError") {
          console.error('Error starting recognition:', error);
        }
      }
    };

    safeRecognitionRef.current = safeRecognition;

    recognition.onend = () => {
      isRecognizingRef.current = false;
      setIsListening(false);
      if (isMicEnabledRef.current && !isSpeakingRef.current && !isProcessingRef.current) {
        timeoutRef.current = setTimeout(() => safeRecognition(), 500);
      }
    };

    recognition.onerror = (event) => {
      if (event.error !== 'aborted') {
        console.error('Speech recognition error:', event.error);
      }
      isRecognizingRef.current = false;
      setIsListening(false);
      if (event.error !== "aborted" && isMicEnabledRef.current && !isSpeakingRef.current && !isProcessingRef.current) {
        timeoutRef.current = setTimeout(() => safeRecognition(), 500);
      }
    };

    const levenshtein = (a, b) => {
      if (a.length === 0) return b.length;
      if (b.length === 0) return a.length;
      const matrix = [];
      for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
      }
      for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
      }
      for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
          if (b.charAt(i - 1) === a.charAt(j - 1)) {
            matrix[i][j] = matrix[i - 1][j - 1];
          } else {
            matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1));
          }
        }
      }
      return matrix[b.length][a.length];
    };

    const isHotwordDetected = (transcript, hotword) => {
      const t = transcript.toLowerCase();
      const h = hotword.toLowerCase().trim();
      if (!h) return true; // If no hotword, accept all
      if (t.includes(h)) return true;

      // Fuzzy match for single word names (like "Jarvis" or "Sneha")
      const hotwords = h.split(/\s+/);
      const transcriptWords = t.replace(/[^\w\s]/g, '').split(/\s+/); // Remove punctuation
      
      if (hotwords.length === 1) {
        const maxTypos = h.length <= 4 ? 1 : 2;
        for (const w of transcriptWords) {
          if (levenshtein(w, h) <= maxTypos) return true;
        }
      } else {
        // For multi-word names, check if at least one of the primary words is mentioned fuzzily
        // e.g. "Virtual Assistant" -> if they just say "Assistant" or "Virtual"
        for (const hw of hotwords) {
          if (hw.length > 4) {
            for (const w of transcriptWords) {
              if (levenshtein(w, hw) <= 1) return true;
            }
          }
        }
      }
      return false;
    };

    recognition.onresult = async (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript.trim();
      console.log("heard:", transcript);
      
      if (isHotwordDetected(transcript, userData.assistantName || "Virtual Assistant") && !isProcessingRef.current) {
        setUserText(transcript);
        setAiText(""); // Clear AI during processing
        isProcessingRef.current = true;
        recognition.stop();
        isRecognizingRef.current = false;
        setIsListening(false);
        try {
          const data = await getGeminiResponse(transcript);
          console.log("Gemini data received:", data);
          handleCommand(data);
          setAiText(data.response);
        } catch (error) {
          console.error('Error processing command:', error);
        } finally {
          isProcessingRef.current = false;
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
          if (isMicEnabledRef.current) {
            setTimeout(() => safeRecognition(), 1000);
          }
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
        if (isMicEnabledRef.current && !isListening && !isProcessingRef.current) {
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

  React.useEffect(() => {
    if (!isSidebarOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeSidebar();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isSidebarOpen, closeSidebar]);

  React.useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  const historyItems = [...(userData?.history || [])].reverse();

  return (
    <div className='relative w-full min-h-screen overflow-hidden bg-gradient-to-t from-black to-[#02023d] text-white'>
      {isSidebarOpen && (
        <button
          type="button"
          className='fixed inset-0 z-40 bg-black/50 lg:hidden'
          onClick={closeSidebar}
          aria-label='Close sidebar'
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 h-screen w-[280px] max-w-[86vw] border-r border-[#2340a3] bg-[linear-gradient(180deg,#07073a_0%,#02021b_100%)] shadow-2xl shadow-black/70 transition-transform duration-300 ease-out lg:w-[300px] ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0 pointer-events-none lg:pointer-events-auto"}`}>
        <div className='flex h-full flex-col'>
          <div className='flex items-center justify-between border-b border-[#2340a3] px-4 py-4'>
            <div>
              <h2 className='text-white font-semibold text-[18px]'>Assistant Menu</h2>
              <p className='text-white text-[12px]'>Actions and conversation history</p>
            </div>
            <button
              type='button'
              className='flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20'
              onClick={closeSidebar}
              aria-label='Close menu'
            >
              <FiX className='w-5 h-5' />
            </button>
          </div>

          <div className='grid grid-cols-1 gap-3 p-4'>
            <button
              type='button'
              className='w-full min-h-[52px] rounded-2xl border border-[#2a4cc3] bg-[#2354f4] text-white font-semibold text-[15px] px-4 flex items-center gap-3 hover:bg-[#1f47cf] transition-colors shadow-lg shadow-blue-950/40'
              onClick={() => {
                closeSidebar();
                navigate("/customize");
              }}
            >
              <FiSettings className='w-4 h-4 shrink-0' />
              Customize Assistant
            </button>
            <button
              type='button'
              className='w-full min-h-[52px] rounded-2xl border border-white/15 bg-white/10 text-white font-semibold text-[15px] px-4 flex items-center gap-3 hover:bg-white/15 transition-colors'
              onClick={handleLogout}
            >
              <FiLogOut className='w-4 h-4 shrink-0' />
              Log Out
            </button>
          </div>

          <div className='flex-1 min-h-0 px-4 pb-4'>
            <div className='flex items-center gap-2 mb-3'>
              <FiClock className='w-4 h-4 text-white' />
              <h3 className='text-white font-semibold text-[15px]'>History</h3>
            </div>

            <div className='h-full overflow-y-auto pr-1 space-y-2'>
              {historyItems.length === 0 && (
                <div className='rounded-2xl border border-[#2340a3] bg-[#0a0a33] px-4 py-3 text-[13px] text-white'>
                  No history yet. Your commands will appear here.
                </div>
              )}

              {historyItems.map((item, index) => (
                <button
                  key={`${item}-${index}`}
                  type='button'
                  className='history-btn w-full text-left rounded-2xl border border-[#2340a3] bg-[#0a0a33] px-4 py-3 text-[13px] leading-5 text-white hover:border-[#5b82ff] hover:bg-[#11114b] transition-colors'
                  onClick={() => {
                    setUserText(item);
                    setAiText("");
                    closeSidebar();
                  }}
                  title={item}
                >
                  <span className='block max-h-[60px] overflow-hidden break-words'>{item}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <div className='min-h-screen w-full lg:pl-[300px]'>
        <div className='mx-auto flex min-h-screen w-full max-w-[1200px] flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8'>
          <div className='flex items-center justify-between gap-3'>
            <button
              type='button'
              className='flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#2a4cc3] bg-[#2354f4] text-white transition-colors shadow-lg shadow-blue-950/50 hover:bg-[#1f47cf] lg:hidden'
              onClick={toggleSidebar}
              aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
            >
              {isSidebarOpen ? <FiX className='w-6 h-6' /> : <FiMenu className='w-6 h-6' />}
            </button>

            <div className='ml-auto text-right'>
              <h1 style={{ color: "white", font: "caption" }} className='text-[18px] sm:text-[20px]'>
                I&apos;m {userData.assistantName}
              </h1>
              <p className='text-white text-[12px] sm:text-[14px]'>
                {isListening ? "Listening..." : isMicEnabled ? "Ready" : "Mic Off"}
              </p>
            </div>
          </div>

          <div className='flex flex-1 flex-col items-center justify-center gap-8 pb-8 sm:gap-10 md:gap-12'>
            <div className='flex w-full justify-center'>
              <div className='flex h-[260px] w-full max-w-[280px] items-center justify-center overflow-hidden rounded-[28px] border border-blue-400/30 bg-[#060622] p-3 shadow-2xl shadow-blue-500/30 sm:h-[320px] sm:max-w-[320px] md:h-[380px] md:max-w-[360px]'>
                <img src={userData?.assistantImage} alt="assistant" className='h-full w-full object-contain rounded-xl' />
              </div>
            </div>

            <div onClick={toggleMic} className='relative flex items-center justify-center cursor-pointer group'>
              {/* Glowing backdrop */}
              <div className={`absolute inset-0 rounded-full blur-2xl transition-all duration-700 ${!isMicEnabled ? 'bg-red-500/20 scale-95' : aiText ? 'bg-cyan-500/30 scale-100' : 'bg-blue-600/30 animate-pulse scale-110'}`}></div>

              {!aiText && (
                <video 
                  src={userImg} 
                  autoPlay 
                  loop 
                  muted 
                  className={`relative z-10 h-[100px] w-[100px] object-cover rounded-full border-[2px] transition-all duration-500 group-hover:scale-105 ${!isMicEnabled ? 'border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.3)] opacity-75' : 'border-blue-400/40 shadow-[0_0_20px_rgba(37,99,235,0.4)]'} sm:h-[130px] sm:w-[130px] md:h-[160px] md:w-[160px]`} 
                />
              )}
              {aiText && (
                <video 
                  src={aiImg} 
                  autoPlay 
                  loop 
                  muted 
                  className={`relative z-10 h-[100px] w-[100px] object-cover rounded-full border-[2px] transition-all duration-500 group-hover:scale-105 ${!isMicEnabled ? 'border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.3)] opacity-75' : 'border-cyan-300/50 shadow-[0_0_20px_rgba(34,211,238,0.5)]'} sm:h-[130px] sm:w-[130px] md:h-[160px] md:w-[160px]`} 
                />
              )}
            </div>

            <div className='w-full max-w-[560px] flex flex-col gap-4 px-4'>
              {userText && (
                <p className='text-blue-200 text-[15px] sm:text-[16px] font-medium text-center drop-shadow-md'>
                  &quot;{userText}&quot;
                </p>
              )}
              <h1 className={`text-white min-h-[28px] break-words px-2 text-[17px] sm:text-[19px] text-center drop-shadow-lg tracking-wide ${!aiText && userText ? 'animate-pulse text-blue-300' : ''}`}>
                {aiText ? aiText : !userText ? (isMicEnabled ? "Listening for your command..." : "Mic is off. Tap the circle to wake me up.") : "Processing..."}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home;
