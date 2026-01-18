import React from 'react';
import { Link } from 'react-router-dom'
import heroImg from '../assets/hostel.jpg'
const Hero = () => {
  return (
    <div id="home" className="relative bg-[#800020] h-[600px] w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Different Hostels in FUTO"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#800020]/60 to-[#800020]/90"></div>
        {/* White Stripes Overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 20px)' }}></div>
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center z-10">
        <span className="text-white font-bold tracking-widest uppercase mb-4 text-sm md:text-base animate-fade-in">
          The Ultimate Student Sanctuary
        </span>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
          Elevate Your Lifestyle, <br />
          <span className="text-white">
            Dominate Your Academics
          </span>
        </h1>

        <p className="text-gray-100 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed">
          Don't just stay on campus—thrive. Secure your premium living space at FUTO and experience an environment engineered for safety, comfort, and relentless academic success.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            to="/rooms"
            className="px-8 py-4 bg-white text-[#800020] rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg text-center"
          >
            Accept & Continue
          </Link>
          <a
            href="/#about"
            className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-[#800020] transition-all transform hover:scale-105 text-center"
          >
            Explore Facilities
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;