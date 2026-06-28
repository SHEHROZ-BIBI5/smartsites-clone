 import React from "react";
import img1 from "../assets/img1.jpg";
import SecondLogo from "./logo2/SecondLogo";

const TeamSucceed = () => {
  return (
    <div > 
    <div className="bg-white py-6 px-4 md:px-16 flex flex-col-reverse md:flex-row items-center gap-10 md:gap-14">
      
      {/* Left Side: Text */}
      <div className="w-full md:w-1/2 text-left space-y-5">
        <h1
          className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight text-center"
          data-aos="fade-right"
        >
          The team <br /> you need <br /> to succeed
        </h1>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed text-center" data-aos="fade-up">
          Fueled by passion <br />
          and a commitment to our clients, <br />
          our team of over 100 digital experts drives performance.
        </p>

        <button
          className="bg-yellow-400 hover:bg-yellow-500 transition-all text-black px-6 py-2.5 rounded shadow font-medium text-center"
          data-aos="fade-up"
        >
          Discover SmartSites
        </button>
      </div>

      {/* Right Side: Image */}
      <div
        className="w-full  flex justify-center"
        data-aos="fade-up-left"
      >
        <img
          src={img1}
          alt="Team Image"
     className="w-[130%] md:w-[150%] lg:w-[160%] object-cover -ml-10"

         />
      </div>
    </div>
  <SecondLogo />
  </div>
  );
};

export default TeamSucceed;
