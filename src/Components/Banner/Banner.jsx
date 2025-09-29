import React from 'react';
import { FaArrowRightLong } from "react-icons/fa6";

export default function Banner() {
  return (
    <div className="w-full">
      <div className="w-full ">
        <div className="bg-white p-8 lg:p-12">
          <div className="bg-blue-600 rounded-2xl p-8 lg:p-16 text-center">
            <h2 className="text-white text-2xl sm:text-3xl lg:text-5xl font-bold mb-6 lg:mb-8">
              Get In Touch
            </h2>
            
            <p className="text-white text-sm lg:text-lg leading-relaxed mb-8 lg:mb-10 max-w-xl mx-auto">
              Contact us now to enquire our plumbing services, whether you have a commercial project that requires support, or a domestic plumbing task that needs the attention of a trusted professional.
            </p>
            
            <button className="bannerButton">
              Book a Professional Plumber
              <FaArrowRightLong />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}