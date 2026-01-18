import React from 'react'
import aboutImg from '../assets/victor.jpeg'

const AboutUs = () => {
  return (
    <div id="about" className="py-20 bg-white" style={{ backgroundImage: 'repeating-linear-gradient(135deg, rgba(128, 0, 32, 0.03) 0px, rgba(128, 0, 32, 0.03) 1px, transparent 1px, transparent 20px)' }}>
      <div className="container mx-auto px-4 flex flex-col items-center text-center">
        <img 
          src={aboutImg} 
          alt="Achebe Kosiso Victor" 
          className="w-48 h-48 rounded-full object-cover border-4 border-red-100 mb-6 shadow-lg" 
        />
        
        <h2 className="text-3xl font-bold mb-2 text-gray-900">About Me</h2>
        
        <h3 className="text-xl text-[#800020] font-semibold mb-4">
          Achebe Kosiso Victor
        </h3>
        
        <p className="max-w-2xl text-gray-600 leading-relaxed">
           I am a passionate Full Stack Developer dedicated to building efficient and user-friendly solutions. This project demonstrates my skills in creating modern web applications that solve real-world problems.
        </p>
      </div>
    </div>
  )
}

export default AboutUs