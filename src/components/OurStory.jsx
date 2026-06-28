 import video1 from '../assets/video1.webm';
import Logo from './Logo'; 

const OurStory = () => {
  return (
    <div className="w-full bg-white py-10 px-4 overflow-x-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8">
        
        {/* 🎥 Video on Left */}
        <div className="w-full lg:w-1/2">
          <video
            className="rounded-lg shadow-lg w-full h-auto object-cover"
            autoPlay
            loop
            muted
            playsInline
            src={video1}
          />
        </div>
          
          {/* 📜 Text on Right */}
<div className="w-full lg:w-1/2">
  <h1 className="text-4xl lg:text-5xl font-extrabold text-[#1e2b66] mb-6 text-center">
    Our Story
  </h1>
  <p className="text-gray-700 text-base leading-relaxed text-center lg:text-left">
    SmartSites was founded by brothers Alex and Michael Melen, who grew up with a passion for all things digital. With an innovative vision and a lot of hard work, SmartSites quickly became one of America’s fastest growing companies.
    <br /><br />
    Our relentless focus on our clients has led us to over 1,000 5-star reviews since our inception in 2011. When Dun & Bradstreet asked “How satisfied do you feel about the quality of service?”, we scored a phenomenal 97%. We keep our clients happy by delivering results that exceed their expectations.
    <br /><br />
    Our headquarters are located in Paramus, New Jersey, serving numerous clients worldwide. Come join our growing SmartSites family!
  </p>
        </div>
      </div>
      <Logo />
    </div>
  );
};

export default OurStory;