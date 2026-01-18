import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#800020] text-white pt-12 pb-8 border-t-4 border-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">De Viktor <span className="text-red-200">Hostels</span></h3>
            <p className="text-gray-300 leading-relaxed">
              Providing safe, comfortable, and conducive accommodation for the students of the Federal University of Technology Owerri.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-red-200">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/#home" className="hover:text-white transition">Home</a></li>
              <li><Link to="/rooms" className="hover:text-white transition">Book a Room</Link></li>
              <li><a href="/#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="/#services" className="hover:text-white transition">Services</a></li>
              <li><a href="/#contact" className="hover:text-white transition">Contact Support</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-red-200">Contact Us</h4>
            <ul className="space-y-2 text-gray-300">
              <li>PMB 1526, Owerri, Imo State</li>
              <li>support@futohostels.com</li>
              <li>+234 800 000 0000</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-red-900 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Federal University of Technology Owerri. All rights reserved.</p>
          <p className="mt-2 text-red-200">Programmed by Achebe Kosiso Victor</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;