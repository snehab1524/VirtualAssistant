import React from "react";
import Card from "../components/Card";
import { IoMdArrowRoundBack } from "react-icons/io";

import image1 from "../assets/image1.jpeg";
import image2 from "../assets/image2.jpeg";
import image3 from "../assets/authbg.jpeg";
import image4 from "../assets/image4.jpeg";
import image5 from "../assets/image5.jpeg";
import image6 from "../assets/image6.jpeg";
import image7 from "../assets/image7.jpeg";

import { LuImagePlus } from "react-icons/lu";
import { userDataContext } from "../context/userDataContext";
import { useNavigate } from "react-router-dom";

function Customize() {
  const {
    frontendImage,
    setFrontendImage,
    setBackendImage,
    selectedImage,
    setSelectedImage,
  } = React.useContext(userDataContext);

  const inputImage = React.useRef(null);
  const navigate = useNavigate();

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFrontendImage(URL.createObjectURL(file));
    setBackendImage(file);
    setSelectedImage("input"); 
  };

  const images = [image1, image2, image3, image4, image5, image6, image7];

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        padding: "20px",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to top, black, #030353)",
      }}
    >
      <IoMdArrowRoundBack style={{ color: "white" }}  className='absolute top-[30px] cursor-pointer left-[30px] w-[25px] h-[25px]' 
              onClick={()=>navigate ("/")}/>
      <h1
        style={{ color: "white" }}
        className="text-[30px] mb-[30px] text-center"
      >
        Select your Assistant Image
      </h1>

    
      <div className="w-full max-w-[900px] flex justify-center items-center flex-wrap gap-[15px]">
        {images.map((img, index) => (
          <div
            key={index}
            onClick={() => setSelectedImage(img)}
            className={`${
              selectedImage === img ? "border-4 border-white" : ""
            }`}
          >
            <Card image={img} />
          </div>
        ))}

       
        <div
          className={`w-[90px] h-[160px] lg:w-[200px] lg:h-[300px] bg-[#030326] border-2 border-[#0000ffaf] rounded-2xl overflow-hidden
          hover:shadow-2xl hover:shadow-blue-500/50 cursor-pointer transition-all
          hover:border-4 hover:border-white flex justify-center items-center
          ${selectedImage === "input" ? "border-4 border-white" : ""}`}
          onClick={() => {
            inputImage.current.click();
          }}
        >
          {!frontendImage && (
            <LuImagePlus style={{ color: "white" }} className="w-[25px] h-[25px]" />
          )}

          {frontendImage && (
            <img
              src={frontendImage}
              alt="uploaded"
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>

      
      <input
        type="file"
        accept="image/*"
        ref={inputImage}
        className="hidden"
        onChange={handleImage}
      />

     
      {selectedImage && (
        <button className="min-w-[150px] h-[60px] bg-blue-600 rounded-full text-white font-semibold cursor-pointer text-[20px] mt-[25px]" onClick={()=>navigate("/customize2" )}>
          Next
        </button>
      )}
    </div>
  );
}

export default Customize;
