 import React from 'react';
import logo1 from '../assets/logo2/bloomberg-badge.svg';
import logo2 from '../assets/logo2/business-week-badge.svg';
import logo3 from '../assets/logo2/forbes-badge.svg';
import logo4 from '../assets/logo2/inc-badge.svg';
import logo5 from '../assets/logo2/npr-badge.svg';

const Logo = () => {
  const logos = [logo1, logo2, logo3, logo4, logo5];

  return (
    <div
      className="py-10"
      data-aos="fade-up"
    >
      <div className="flex flex-wrap justify-center items-center gap-6">
        {logos.map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt={`logo-${index}`}
            className="h-12 w-auto filter grayscale hover:grayscale-0 transition duration-500"
          />
        ))}
      </div>
    </div>
  );
};

export default Logo;
