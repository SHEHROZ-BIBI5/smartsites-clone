 import img from '../assets/img1.jpg';
import {
  FaLaptopCode,
  FaSearch,
  FaBullhorn,
  FaEnvelopeOpenText,
  FaShareAlt,
} from 'react-icons/fa';

const services = [
  {
    title: 'Web Design',
    icon: <FaLaptopCode className="text-white text-[60px]" />,
    description: 'Create a brand and communicate your value.',
  },
  {
    title: 'SEO',
    icon: <FaSearch className="text-white text-[60px]" />,
    description: 'Find new clients organically and grow a foundation for tomorrow.',
  },
  {
    title: 'PPC',
    icon: <FaBullhorn className="text-white text-[60px]" />,
    description: 'Put your business in front of the right people today.',
  },
  {
    title: 'Email & SMS',
    icon: <FaEnvelopeOpenText className="text-white text-[60px]" />,
    description: 'Get more out of your current website visitors.',
  },
  {
    title: 'Social Media',
    icon: <FaShareAlt className="text-white text-[60px]" />,
    description: 'Increase awareness by engaging with your audience.',
  },
];

const ResultsSection = () => {
  return (
    <div
      className="w-full min-h-screen bg-cover bg-center overflow-x-hidden"
      style={{ backgroundImage: `url(${img})` }}
    >
      <div className="flex flex-col items-center justify-center min-h-screen bg-black bg-opacity-70 px-4 py-12">
        {/* 🚀 Large Heading */}
        <h1 className="text-5xl lg:text-6xl font-extrabold text-white text-center mb-16">
          Results-driven Marketing
        </h1>

        {/* 🧩 Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center w-full h-72 rounded-xl shadow-xl bg-transparent transition hover:bg-yellow-400 hover:text-black px-6 text-white text-center"
            >
              {service.icon}
              <h2 className="text-xl lg:text-2xl font-bold mt-4">{service.title}</h2>
              <p className="mt-2 text-sm lg:text-base font-medium">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultsSection;