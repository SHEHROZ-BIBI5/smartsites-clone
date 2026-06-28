 import { FaCheck } from "react-icons/fa";
import national from '../../assets/national.png';
import natalie from '../../assets/natalie.png';
import ContactForm from '../ContactForm';

const MarketingContact = () => {
  return (
    <div className="bg-[#275383] text-white py-10 px-4 md:px-10 flex flex-col md:flex-row gap-8 items-start mt-28">
      
      {/* Left Side: Form with smaller height and no bottom space */}
      <div className="w-full md:w-[40%] pl-2">
        <div className="bg-white rounded-md p-4 text-black shadow-md h-fit">
          <ContactForm />
        </div>
      </div>

      {/* Right Side: Shifted left with less margin */}
      <div className="w-full md:w-[55%] ml-[-10px] space-y-5">

        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-semibold leading-snug">
          Ready to speak with a marketing expert? Give us a ring{" "}
          <span className="text-yellow-400">201-870-6000</span>
        </h1>

        {/* Tick List */}
        <div className="space-y-3 text-base">
          <p className="flex items-start gap-2">
            <FaCheck className="text-white mt-1" />
            Leading Digital Marketing Agency
          </p>
          <p className="flex items-start gap-2">
            <FaCheck className="text-white mt-1" />
            900+ Websites Launched
          </p>
          <p className="flex items-start gap-2">
            <FaCheck className="text-white mt-1" />
            $100M+ Client Revenue Generated
          </p>
        </div>

        {/* Testimonial */}
        <div className="bg-[#13232e] p-6 rounded shadow-md flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <img src={national} alt="National Marketing" className="h-32" />
          </div>

          <div className="flex flex-col justify-between">
            <p className="italic text-lg leading-relaxed">
              "In the first 4 months SmartSites has done more for us than our previous SEO agency did in 12 months."
            </p>
            <div className="flex items-center gap-3 mt-4">
              <img src={natalie} alt="Natalie" className="h-10 w-10 object-cover" />
              <div>
                <p className="font-semibold text-white">Natalie Winters</p>
                <h6 className="text-xs text-gray-300">Anchor Industries Inc</h6>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MarketingContact;
