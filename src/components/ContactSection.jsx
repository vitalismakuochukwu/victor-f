import React, { useState } from 'react';

const ContactSection = ({ className, showForm = true }) => {
  const [isFormVisible, setIsFormVisible] = useState(false);

  return (
    <section id="contact" className={className || "py-20 bg-white relative overflow-hidden"} style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(128, 0, 32, 0.1) 0px, rgba(128, 0, 32, 0.1) 1px, transparent 1px, transparent 20px)' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-[#800020] font-bold tracking-widest uppercase text-sm">FUTO Support</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Get in Touch</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We are here to assist you. Reach out to us for any inquiries regarding hostel allocation or facilities.
          </p>
        </div>

        <div className={`grid grid-cols-1 ${showForm ? 'md:grid-cols-2' : 'max-w-3xl mx-auto'} gap-12 max-w-6xl mx-auto`}>
          {/* Contact Info with Icons */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-[#800020] p-3 rounded-full text-white shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Office Location</h3>
                <p className="text-gray-600 mt-1">Senate Building, FUTO<br/>PMB 1526, Owerri, Imo State</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-[#800020] p-3 rounded-full text-white shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Helplines</h3>
                <p className="text-gray-600 mt-1">Student Affairs: +234 803 000 0000<br/>Security Unit: +234 803 111 1111</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="flex flex-col justify-center items-center">
            {!isFormVisible ? (
              <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Need Assistance?</h3>
                <button onClick={() => setIsFormVisible(true)}
                  className="px-8 py-4 bg-[#800020] text-white font-bold rounded-full hover:bg-[#600018] transition-all transform hover:scale-105 shadow-lg"
                >
                  Contact Us
                </button>
              </div>
            ) : (
            <form className="bg-white p-8 rounded-xl shadow-2xl border border-gray-100">
              <div className="space-y-6">
                <div >
                  <h1 className='text-xl font-bold mb-4 text-[#800020]'>Send a Message</h1>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition text-gray-900 placeholder-gray-400" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition text-gray-900 placeholder-gray-400" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea rows="4" className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition text-gray-900 placeholder-gray-400" placeholder="How can we help you?"></textarea>
                </div>
                <button type="button" className="w-full bg-[#800020] text-white font-bold py-3 rounded-lg hover:bg-[#600018] transition transform hover:scale-[1.02] shadow-lg">
                  Send Message
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
export default ContactSection