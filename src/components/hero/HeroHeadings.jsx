import React, { useEffect, useState } from 'react';

const HeroHeadings = () => {
  const phrases = [
    'We are passionate about Facebook Advertising.',
    'We are passionate about Google Ads.',
    'We are passionate about Instagram Promotions.'
  ];
  
  const [typedText, setTypedText] = useState('');
  const [current, setCurrent] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const currentPhrase = phrases[current];
      if (charIndex < currentPhrase.length) {
        setTypedText((prev) => prev + currentPhrase[charIndex]);
        setCharIndex((prev) => prev + 1);
      } else {
        setTimeout(() => {
          setTypedText('');
          setCharIndex(0);
          setCurrent((prev) => (prev + 1) % phrases.length);
        }, 2000);
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [charIndex, current]);

  return (
    <div className="text-center mb-10">
       <h1 className="text-6xl font-semibold mb-2 w-full mt-10">Award Winning</h1>
      <h1 className="text-6xl font-bold mb-2 w-full">Digital Marketing Agency</h1>

      {/* Typewriter Animated Line */}
      <h6 className="text-2xl font-medium text-white min-h-[2rem]">
        {typedText}
        <span className="animate-pulse">|</span>
      </h6>
    </div>
  );
};

export default HeroHeadings;