// 


import React, { useState } from 'react';
// Link ko react-router-dom se import karein
import { Link } from "react-router-dom"; 
import { FaBuilding, FaShareAlt, FaQuestionCircle, FaUser, FaEnvelope, FaPhone } from 'react-icons/fa';
import HeroHeadings from './HeroHeadings';
import HeroBottom from './HeroBottom';

const Hero = () => {
  const [expanded, setExpanded] = useState(false);
  
  // Form state
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '',
    company: '', service: '', help: '',
  });
  const [errors, setErrors] = useState({});

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  
  // Step 1 validation
  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Full Name is required.';
    if (!formData.email) {
      newErrors.email = 'Email Address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Step 2 validation (Naya add kiya gaya hai)
  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.company) newErrors.company = 'Company name is required.';
    if (!formData.service) newErrors.service = 'This field is required.';
    if (!formData.help) newErrors.help = 'Please tell us how we can help.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Agle step par jaane ka function
  const handleNextStep = () => {
    if (validateStep1()) {
      setErrors({}); // Purane errors saaf karein
      setStep(2);
    }
  };
  
  // Form submit karne ka function
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep2()) {
      setErrors({}); // Purane errors saaf karein
      setStep(3);
    }
  };

  // Icon ke sath wala Input component
  const IconInput = ({ icon, name, placeholder, type = 'text', value, onChange, error }) => (
    <div className="w-full">
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
          {icon}
        </span>
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`p-3 pl-10 rounded-md border-b-2 bg-black text-white focus:outline-none w-full ${error ? 'border-red-500' : 'border-white'}`}
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );

  return (
    <div className="relative text-white bg-gray-800 p-4 sm:p-10 overflow-x-hidden min-h-screen">
      <HeroHeadings />

      {/* Need Help? Button */}
      {!expanded && (
        <div
          className="fixed top-1/2 -translate-y-1/2 right-0 w-12 h-48 bg-yellow-500 rounded-l-md shadow-lg cursor-pointer flex items-center justify-center hover:bg-yellow-600 transition z-50"
          onClick={() => setExpanded(true)}
        >
          <span className="transform -rotate-90 text-black font-bold tracking-widest">Need Help?</span>
        </div>
      )}

      {/* Expanded Help Card */}
      {expanded && (
        <div className="fixed top-1/2 -translate-y-1/2 right-4 w-[90vw] max-w-sm h-auto bg-white text-black rounded-lg shadow-xl p-6 z-50">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Digital Support Portal</h2>
            <button onClick={() => setExpanded(false)} className="text-red-500 font-bold text-2xl">×</button>
          </div>
          <p className="text-gray-700 mb-4">
            For direct assistance, please visit our dedicated help center.
          </p>
          {/* Card ke andar Image aur Link */}
          <Link to="/help-center">
            <img 
              src="https://images.unsplash.com/photo-1556740758-90de374c12ad?w=500&q=80" 
              alt="Visit our Help Center" 
              className="rounded-md w-full hover:opacity-90 transition-opacity"
            />
          </Link>
        </div>
      )}

      {/* Form Section - Mobile par margin kam kar diya gaya hai */}
      <div className="bg-black text-white flex flex-col py-8 px-4 sm:px-8 mt-20 md:mt-28 border-l-4 border-yellow-400">
        {step === 1 && (
          <form onSubmit={(e) => { e.preventDefault(); handleNextStep(); }}>
            <div className="w-full flex flex-col md:flex-row justify-between items-start gap-6">
              <div className="w-full flex flex-col md:flex-row gap-6">
                <IconInput icon={<FaUser />} name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} error={errors.fullName} />
                <IconInput icon={<FaEnvelope />} name="email" placeholder="Email Address" type="email" value={formData.email} onChange={handleChange} error={errors.email} />
                <IconInput icon={<FaPhone />} name="phone" placeholder="Phone Number (Optional)" type="tel" value={formData.phone} onChange={handleChange} />
              </div>
              <div className="w-full md:w-auto mt-4 md:mt-0">
                <button type="submit" className="bg-yellow-400 text-black font-bold px-8 py-3.5 rounded-md hover:bg-yellow-600 transition w-full">
                  Get Started
                </button>
              </div>
            </div>
          </form>
        )}
        
        {step === 2 && (
          <form onSubmit={handleSubmit}>
            <div className="w-full flex flex-col md:flex-row justify-between items-start gap-6">
               <div className="w-full flex flex-col md:flex-row gap-6">
                 <IconInput icon={<FaBuilding />} name="company" placeholder="Company" value={formData.company} onChange={handleChange} error={errors.company} />
                 <IconInput icon={<FaShareAlt />} name="service" placeholder="Social Media Management" value={formData.service} onChange={handleChange} error={errors.service} />
                 <IconInput icon={<FaQuestionCircle />} name="help" placeholder="How can we help?" value={formData.help} onChange={handleChange} error={errors.help} />
               </div>
               <div className="w-full md:w-auto mt-4 md:mt-0">
                 <button type="submit" className="bg-yellow-400 text-black font-bold px-8 py-3.5 rounded-md hover:bg-yellow-600 transition w-full">
                   Submit
                 </button>
               </div>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="text-center text-white p-8">
             <h2 className="text-3xl font-bold text-yellow-400 mb-4">Submission Successful!</h2>
             <p className="text-lg mb-6">Thank you for reaching out. We have received your information and will be in touch shortly.</p>
             <div className="text-left bg-gray-900 p-6 rounded-lg inline-block">
                <h3 className="text-xl font-semibold mb-4 border-b pb-2">Your Provided Information:</h3>
                <p><strong>Full Name:</strong> {formData.fullName}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                {formData.phone && <p><strong>Phone:</strong> {formData.phone}</p>}
                <p><strong>Company:</strong> {formData.company}</p>
                <p><strong>Service:</strong> {formData.service}</p>
                <p><strong>Inquiry:</strong> {formData.help}</p>
             </div>
          </div>
        )}
      </div>
      <HeroBottom />
    </div>
  );
};

export default Hero;