import React from 'react'
 import logo from '../assets/logo1.jpeg';
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaXTwitter,
} from 'react-icons/fa6';

const SecondaryFooter = () => {
  return (
    <div>
             <footer className="bg-black text-white py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-start ">
           <div className="flex items-center gap-6 w-full md:w-1/2">
            <img src={logo} alt="logo" className=" h-6 object-cover rounded" />

            <div className="flex gap-3  text-white">
              <FaFacebookF />
              <FaXTwitter />
              <FaInstagram />
              <FaYoutube />
              <FaLinkedinIn />
            </div>
          </div>

           <p className="text-xs text-white ml-0  ">
            Privacy Policy © 2011-2025 All Rights Reserved.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default SecondaryFooter
