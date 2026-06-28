 import React, { useState } from 'react';
import {
  img1, img2, img3,
  img4, img5, img6,
  img7, img8, img9,
  img10, img11, img12,
  img13, img14, img15,
  img16, img17, img18,
  img19, img20, img21,
  img23, img24, img25
} from '../assets/allImages';

const links = [
  { name: "Home Services", images: [img1, img2, img3] },
  { name: "Medical", images: [img4, img5, img6] },
  { name: "Legal", images: [img7, img8, img9] },
  { name: "Automotive", images: [img10, img11, img12] },
  { name: "B2B", images: [img13, img14, img15] },
  { name: "Retail", images: [img16, img17, img18] },
  { name: "Industrial", images: [img19, img20, img21] },
  { name: "Small Business", images: [img23, img24, img25] }
];

const statsData = [
  ["532%", "Increase in total site traffic"],
  ["510%", "Increase in referral traffic"],
  ["Air Duct Brothers", "Airduct Brothers"],
  ["375%", "Increase in leads"],
  ["244%", "Increase in organic search traffic"],
  ["Velocity Moving", "Velocity Moving"],
  ["652%", "Increase in total site traffic"],
  ["28%", "Increase in average time on site"]
];

const ServicesMarketing = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="bg-white text-center py-10 px-4 overflow-x-hidden">
      <h1 className="text-3xl font-bold mb-6">Remarkable Results</h1>

      {/* Navigation Links */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {links.map((link, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={`px-4 py-2 rounded-full border transition-all duration-300 text-sm font-medium ${
              active === index
                ? 'bg-[#1e2b66] text-white'
                : 'bg-white text-gray-700 border-gray-300'
            }`}
          >
            {link.name}
          </button>
        ))}
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 overflow-x-hidden">
        {links[active].images.map((img, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 shadow-md rounded-lg overflow-hidden transform hover:-translate-y-1 transition duration-300"
          >
            <div className="p-4 font-semibold text-[#1e2b66] text-lg">{links[active].name}</div>
            <img src={img} alt="card" className="w-full h-52 object-cover" />
            <div className="p-4 text-sm text-left space-y-1">
              <p className="font-bold text-[#1e2b66]">{statsData[idx % statsData.length][0]}</p>
              <p className="text-gray-700">{statsData[idx % statsData.length][1]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesMarketing;