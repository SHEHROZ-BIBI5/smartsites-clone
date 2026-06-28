 import React, { useState, useRef } from 'react';
import { FaFacebookF, FaGoogle } from 'react-icons/fa';
import bgLogo from '../assets/logo1.jpeg';

// 🎨 All Image Imports (use your actual image paths)
 import img1 from "../assets/logo3/alex-skory-banner.jpg";
import img2 from "../assets/logo3/anastasia-rzhevskaya-banner.webp";
import img3 from "../assets/logo3/ancestral-supplements-review-banner (1).webp";
import img4 from "../assets/logo3/anderson-advertising-banner-2.webp";
import img5 from "../assets/logo3/anexio-banner-1.webp";
import img6 from "../assets/logo3/chicago-watermark-banner-1-370x188 (1).webp";
import img7 from "../assets/logo3/exclusive-taxi-car-services-banner-370x188.webp";
import img8 from "../assets/logo3/heritage-paving-and-masonry-banner-370x188.webp";
import img9 from "../assets/logo3/joto-pro-banner-370x188.webp";
import img10 from "../assets/logo3/mes-inc-banner-370x188.webp";
import img11 from "../assets/logo3/mind-and-body-banner-370x188.webp";
import img12 from "../assets/logo3/mind-body-health-group-banner-370x188 (1).webp";
import img13 from "../assets/logo3/nancy-defilippis-banner-370x188.webp";
import img14 from "../assets/logo3/perfect-dashboard-banner-370x188.webp";
import img15 from "../assets/logo3/pet-costume-center-banner-370x188.webp";
import img16 from "../assets/logo3/plasma-powder-systems-inc-banner-370x188.webp";
import img17 from "../assets/logo3/print-crazee-review-banner.webp";
import img18 from "../assets/logo3/pursuit-of-happiness-banner-1.webp";
import img19 from "../assets/logo3/shea-booth-banner-370x188.webp";
import img20 from "../assets/logo3/south-florida-distillers-banner-1.webp";
import img21 from "../assets/logo3/the-logo-boutique-banner-370x188.webp";
import img22 from "../assets/logo3/the-small-business-expo-banner-370x188.webp";
import img23 from "../assets/logo3/williamsburg-charter-sails-banner-370x188.webp";

const filters = [
  'Amazing Results',
  'Great Value',
  'PPC Advertising',
  'Organic SEO',
  'Website Design',
  'Best Agency',
  'Very Responsive',
];

const allImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18, img19, img20, img21];
let imageIndex = 0;

const generateCards = (filterName) => {
  const cards = [];
  for (let i = 0; i < 3; i++) {
    const img = allImages[imageIndex % allImages.length];
    imageIndex++;
    cards.push({
      img,
      name: `${filterName} Client ${i + 1}`,
      title: i % 2 === 0 ? 'SEO Expert' : 'Design Lead',
      badge: i % 2 === 0 ? 'facebook' : 'google',
      stats: [
        `${Math.floor(Math.random() * 500) + 100}% Increase in traffic`,
        `${Math.floor(Math.random() * 300) + 50}% Increase in leads`,
      ],
    });
  }
  return cards;
};

const cardsMap = filters.reduce((acc, f) => {
  acc[f] = generateCards(f);
  return acc;
}, {});

const OurClients = () => {
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const scrollRef = useRef(null);

  return (
    <div
      className="relative bg-gray-50 py-12 px-4 sm:px-10 lg:px-16 bg-cover bg-center overflow-x-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.92)), url(${bgLogo})`,
      }}
    >
      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-[#1e2b66]">Our clients love working with us</h1>
        <p className="text-gray-700 mt-2">Filter by service or attribute to see what's important to you:</p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {filters.map((filter, index) => (
          <button
            key={index}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm border transition font-medium ${
              activeFilter === filter
                ? 'bg-[#1e2b66] text-white'
                : 'bg-gray-200 text-gray-600 hover:bg-[#1e2b66] hover:text-white'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Cards Carousel */}
      <div className="relative">
        {/* Scroll Left Button */}
        <button
          className="absolute -left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
          onClick={() => {
            scrollRef.current?.scrollBy({ left: -320, behavior: 'smooth' });
          }}
        >
          &lt;
        </button>

        {/* Scrollable Cards */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-4 scroll-smooth scrollbar-hide"
        >
          {(cardsMap[activeFilter] || []).map((card, idx) => (
            <div
              key={idx}
              className="min-w-[300px] bg-white bg-opacity-95 shadow-lg rounded-lg overflow-hidden relative"
            >
              <div className="relative">
                <img src={card.img} alt={card.name} className="w-full h-48 object-cover" />
                <div className="absolute top-3 right-3">
                  {card.badge === 'facebook' ? (
                    <FaFacebookF className="text-blue-600 bg-white p-1 rounded-full" size={24} />
                  ) : (
                    <FaGoogle className="text-red-500 bg-white p-1 rounded-full" size={24} />
                  )}
                </div>
              </div>

              <div className="p-4">
                <p className="text-lg font-semibold text-[#1e2b66]">{card.name}</p>
                <p className="text-sm font-bold text-gray-500 mb-3">{card.title}</p>
                <div className="text-yellow-600 text-sm font-medium space-y-1">
                  {card.stats.map((s, i) => (
                    <p key={i}>{s}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Right Button */}
        <button
          className="absolute -right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
          onClick={() => {
            scrollRef.current?.scrollBy({ left: 320, behavior: 'smooth' });
          }}
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default OurClients;