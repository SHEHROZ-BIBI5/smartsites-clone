 import HeroBottom from "./hero/HeroBottom";
import SecondaryFooter from "./SecondaryFooter";
import img6 from '../assets/hero/img6.svg';
import img7 from '../assets/hero/img7.svg';
import img8 from '../assets/hero/img8.svg';

const PrimaryFooter = () => {
  return (
    <div>
      <footer className="bg-[#13232e] text-white py-8 px-6">
        <div className="flex flex-wrap justify-between gap-6 text-sm">

          {/* Column 1 */}
          <div>
            <h3 className="text-base font-semibold mb-2">Digital Marketing Services</h3>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Web Design</a></li>
              <li><a href="#" className="hover:underline">PPC Advertising</a></li>
              <li><a href="#" className="hover:underline">Organic SEO</a></li>
              <li><a href="#" className="hover:underline">Email & SMS Marketing</a></li>
              <li><a href="#" className="hover:underline">Social Media Marketing</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-base font-semibold mb-2">Company</h3>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">About SmartSites</a></li>
              <li><a href="#" className="hover:underline">Testimonials</a></li>
              <li><a href="#" className="hover:underline">Meet The Team</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-base font-semibold mb-2">Resources</h3>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline">Thought Leadership</a></li>
              <li><a href="#" className="hover:underline">Our Work</a></li>
              <li><a href="#" className="hover:underline">Partners</a></li>
              <li><a href="#" className="hover:underline">Industries We Serve</a></li>
              <li><a href="#" className="hover:underline">Blog</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-base font-semibold mb-2">Recent Blog Posts</h3>
            <ul className="space-y-4">
              <li>
                <p className="text-xs text-gray-200">July 8, 2025</p>
                <a href="#" className="hover:underline text-sm block">3 Google Ads Best Practices for Local Services</a>
                <hr className="border-t border-white mt-1" />
              </li>
              <li>
                <p className="text-xs text-gray-200">July 8, 2025</p>
                <a href="#" className="hover:underline text-sm block">SEO Essentials for New Businesses</a>
                <hr className="border-t border-white mt-1" />
              </li>
              <li>
                <p className="text-xs text-gray-200">July 8, 2025</p>
                <a href="#" className="hover:underline text-sm block">Generative AI for Car Dealership Marketing</a>
                <hr className="border-t border-white mt-1" />
              </li>
            </ul>
          </div>
        </div>

             <HeroBottom imageClass="h-10">
          <img src={img6} alt="logo6" className="h-10" />
          <img src={img7} alt="logo7" className="h-10" />
         <img src={img8} alt="logo8" className="h-10" />
       </HeroBottom>
       </footer>
      <SecondaryFooter />
    </div>
  );
};

export default PrimaryFooter;
