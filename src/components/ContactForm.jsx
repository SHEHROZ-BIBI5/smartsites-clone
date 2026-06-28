 import React, { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaBuilding, FaClipboardList, FaComments } from "react-icons/fa";

const servicesList = [
  "Website Design & Development",
  "Search Engine Optimization",
  "Pay Per Click Marketing",
  "Email & SMS Marketing",
  "Social Media Management",
  "Other",
];

const ContactForm = () => {
  const [selectedServices, setSelectedServices] = useState([]);
  const [showOptions, setShowOptions] = useState(false);

  const handleCheckboxChange = (service) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter((s) => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleSelectAll = () => {
    if (selectedServices.length === servicesList.length) {
      setSelectedServices([]);
    } else {
      setSelectedServices([...servicesList]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      company: e.target.company.value,
      message: e.target.message.value,
      services: selectedServices,
    });
    alert("Form submitted!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5  max-w-md mx-auto bg-white rounded-md shadow-md mb-0 "
    >
      <h2 className="text-2xl font-bold mb-6 text-[#13232e] text-center">Get Started</h2>

      {/* Name */}
      <label className="block mb-1 font-medium text-[#13232e]">Full Name*</label>
      <div className="flex items-center border px-3 py-2 mb-4 rounded">
        <FaUser className="text-[#13232e] mr-2" />
        <input
          type="text"
          name="name"
          required
          className="w-full outline-none text-[#13232e]"
        />
      </div>

      {/* Email */}
      <label className="block mb-1 font-medium text-[#13232e]">Email Address*</label>
      <div className="flex items-center border px-3 py-2 mb-4 rounded">
        <FaEnvelope className="text-[#13232e] mr-2" />
        <input
          type="email"
          name="email"
          required
          className="w-full outline-none text-[#13232e]"
        />
      </div>

      {/* Phone */}
      <label className="block mb-1 font-medium text-[#13232e]">Phone Number*</label>
      <div className="flex items-center border px-3 py-2 mb-4 rounded">
        <FaPhone className="text-[#13232e] mr-2" />
        <input
          type="tel"
          name="phone"
          required
          className="w-full outline-none text-[#13232e]"
        />
      </div>

      {/* Company */}
      <label className="block mb-1 font-medium text-[#13232e]">Company</label>
      <div className="flex items-center border px-3 py-2 mb-4 rounded">
        <FaBuilding className="text-[#13232e] mr-2" />
        <input
          type="text"
          name="company"
          className="w-full outline-none text-[#13232e]"
        />
      </div>

      {/* Select Services */}
      <label className="block mb-1 font-medium text-[#13232e]">Select Services:</label>
      <div className="relative mb-4">
        <button
          type="button"
          onClick={() => setShowOptions(!showOptions)}
          className="w-full border px-4 py-2 rounded bg-gray-50 text-left text-[#13232e] flex items-center"
        >
          <FaClipboardList className="mr-2 text-[#13232e]" />
          {selectedServices.length > 0
            ? `Selected (${selectedServices.length})`
            : "Choose Services"}
        </button>

        {showOptions && (
          <div className="absolute z-10 bg-white border w-full mt-2 max-h-60 overflow-y-auto rounded shadow-md p-3">
            <label className="flex items-center space-x-2 mb-2 font-semibold text-blue-600">
              <input
                type="checkbox"
                checked={selectedServices.length === servicesList.length}
                onChange={handleSelectAll}
              />
              <span>Select All</span>
            </label>
            {servicesList.map((service) => (
              <label
                key={service}
                className="flex items-center space-x-2 mb-1 hover:bg-gray-100 px-2 py-1 rounded text-[#13232e]"
              >
                <input
                  type="checkbox"
                  checked={selectedServices.includes(service)}
                  onChange={() => handleCheckboxChange(service)}
                />
                <span>{service}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Message */}
      <label className="block mb-1 font-medium text-[#13232e]">How can we help you?</label>
      <div className="flex items-start border px-3 py-2 mb-4 rounded">
        <FaComments className="text-[#13232e] mt-1 mr-2" />
        <textarea
          name="message"
          rows="4"
          className="w-full outline-none text-[#13232e]"
        ></textarea>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold w-full  py-5 px-10 rounded-md"
      >
        Submit →
      </button>
    </form>
  );
};

export default ContactForm;
