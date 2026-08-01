import React from "react";
import { userDataContext } from "../context/userDataContext";

function Card({ image }) {
  const {
    setFrontendImage,
    setBackendImage,
    selectedImage,
    setSelectedImage,
  } = React.useContext(userDataContext);

  return (
    <div
      className={`w-[96px] h-[160px] sm:w-[130px] sm:h-[200px] md:w-[160px] md:h-[240px] lg:w-[200px] lg:h-[300px] bg-[#030326] border-2 border-[#0000ffaf] rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-2xl hover:shadow-blue-500/50 hover:border-4 hover:border-white ${
        selectedImage === image ? "border-4 border-white" : ""
      }`}
      onClick={() => {
        setSelectedImage(image);
        setBackendImage(null);
        setFrontendImage(null);
      }}
    >
      <img src={image} alt="assistant" className="w-full h-full object-cover" />
    </div>
  );
}

export default Card;
