 import React from "react";
import Logo from "../Logo";
import images from "../../assets/services.jpg";

const Services = () => {
  return (
    // Main container with blue background and padding
    <div className="min-h-screen bg-blue-300 text-white p-10 flex items-center">
      
      {/* Flex container to hold the two columns (text and image) */}
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Column (Text Content) - Takes up half the width on medium screens and up */}
        <div className="md:w-1/2 text-left">
          <p className="text-xl text-yellow-500 font-semibold">
            Grow Your Business With Scalable Digital Marketing
          </p>
          <h1 className="text-6xl font-bold my-4"> {/* Increased size from 4xl to 6xl */}
            Outsmart the competition with best-in-class digital marketing services
          </h1>
          <h3 className="text-2xl mb-6"> {/* Increased size */}
            Get more traffic. Acquire more customers. Sell more stuff. SmartSites
            offers proven strategies & reliable execution to exceed your
            marketing goals.
          </h3>
          <Logo />
        </div>

        {/* Right Column (Image) - Takes up the other half of the width */}
        <div className="md:w-1/2">
          <img 
            src={images} 
            alt="Digital Marketing Services" 
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
         
      </div>
      <Services/>
    </div>
  );
};

export default Services;