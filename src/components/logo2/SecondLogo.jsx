 import React, { useState, useEffect } from 'react';

// 🖼️ Import logos
import logo1 from '../../assets/logo5/1-page/logo-rackuten.webp';
import logo2 from '../../assets/logo5/1-page/micky-bodies-logo.webp';
import logo3 from '../../assets/logo5/1-page/newman-plastic-surgery-logo.webp';
import logo4 from '../../assets/logo5/1-page/proxy-key-logo.webp';
import logo5 from '../../assets/logo5/1-page/rockville-interiors-badge.webp';

import logo6 from '../../assets/logo5/2-page/a-and-a-coatings-logo.webp';
import logo7 from '../../assets/logo5/2-page/air-duct-brothers-logo.webp';
import logo8 from '../../assets/logo5/2-page/classic-audi-logo.webp';
import logo9 from '../../assets/logo5/2-page/dralex-nyc-logo.webp';
import logo10 from '../../assets/logo5/2-page/shulman-law-group-logo.webp';

import logo11 from '../../assets/logo5/3-page/nationwide-merchant-solutions.webp';
import logo12 from '../../assets/logo5/3-page/njit-1.webp';
import logo13 from '../../assets/logo5/3-page/a-absolute-1.webp';
import logo14 from '../../assets/logo5/3-page/poker-stars.webp';
import logo15 from '../../assets/logo5/3-page/rolls-royce.webp';

// 🧠 Grouped logos
const logoGroups = [
  [logo1, logo2, logo3, logo4, logo5],
  [logo6, logo7, logo8, logo9, logo10],
  [logo11, logo12, logo13, logo14, logo15],
];

const SecondLogo = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // ⏱ Auto-switch slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % logoGroups.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // 📱 Listen to window resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 🖼 Logos to show (3 on mobile, 5 on desktop)
  const getVisibleLogos = () =>
    isMobile ? logoGroups[currentSlide].slice(0, 3) : logoGroups[currentSlide];

  return (
    <div className="py-10 overflow-hidden" data-aos="fade-up">
      {/* 🌟 Logo Container */}
      <div className="flex justify-center transition-all duration-700 ease-in-out">
        <div className="flex gap-6 justify-center flex-wrap">
          {getVisibleLogos().map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`logo-${index}`}
              className="h-16 w-auto filter grayscale hover:grayscale-0 transition duration-500"
            />
          ))}
        </div>
      </div>

      {/* ⭕ Dots */}
      <div className="flex justify-center mt-6 gap-2">
        {Array.from({ length: isMobile ? 5 : logoGroups.length }).map((_, idx) => (
          <span
            key={idx}
            className={`w-3 h-3 rounded-full bg-gray-400 hover:bg-yellow-500 transition-all duration-300 ${
              currentSlide === idx % logoGroups.length ? 'bg-yellow-500 scale-110' : ''
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default SecondLogo;