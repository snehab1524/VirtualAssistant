import React, { useEffect } from "react";
import axios from "axios";
// eslint-disable-next-line no-unused-vars
import { userDataContext } from "./userDataContext";

function UserContext({ children }) {
  const serverUrl = (import.meta.env.VITE_API_URL || "http://localhost:5001").replace(/\/$/, "");

  const [userData, setUserData] = React.useState(null);
  const [frontendImage, setFrontendImage] = React.useState(null);
  const [backendImage, setBackendImage] = React.useState(null);
  const [selectedImage, setSelectedImage] = React.useState(null);

  const handleCurrentUser = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/user/current`, {
        withCredentials: true,
      });

      setUserData(result.data);
      console.log("Current User:", result.data);
    } catch (error) {
      console.log("Current User Error:", error);
      setUserData(null);
    }
  };


  const getGeminiResponse = async (command) => {
    try {

      const result = await axios.post(`${serverUrl}/api/user/ask`, { command }, { withCredentials: true });
      setUserData((prev) => {
        if (!prev) return prev;

        return {
          ...prev,
          history: [...(prev.history || []), command],
        };
      });

      return result.data;
    } catch (error) {
      console.error("Error getting Gemini response:", error);
    }
  };

  useEffect(() => {
    let isMounted = true;
    
    const fetchUser = async () => {
      if (isMounted) {
        await handleCurrentUser();
      }
    };
    
    fetchUser();
    
    return () => {
      isMounted = false;
    };
  }, []);

  const value = {
    serverUrl,
    userData,
    setUserData,
    frontendImage,
    setFrontendImage,
    backendImage,
    setBackendImage,
    selectedImage,
    setSelectedImage,
    getGeminiResponse,
  };

  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
}


export default UserContext;
