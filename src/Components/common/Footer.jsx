import React from "react";
import { FaFacebook, FaXTwitter, FaYoutube, FaLinkedin, FaInstagram } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="fixed bottom-0 w-full pointer-events-none z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-4 py-3">
        {/* Copyright Section */}
        <div className="pointer-events-auto">
          <p className="text-white font-sans px-3 py-1 rounded-md">
            © 2025 TakeYourTicket
          </p>
        </div>
        
        {/* Social Media Section */}
        <div className="flex items-center space-x-4 pointer-events-auto">
          <div className="flex items-center space-x-4  px-4 py-2 rounded-md">
            <span className="text-white">Follow Us</span>
            <a 
              href="#" 
              className="text-white hover:text-blue-400 transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                console.log("Facebook clicked");
              }}
            >
              <FaFacebook size={20} />
            </a>
            <a 
              href="#" 
              className="text-white hover:text-gray-400 transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                console.log("Twitter clicked");
              }}
            >
              <FaXTwitter size={20} />
            </a>
            <a 
              href="#" 
              className="text-white hover:text-red-400 transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                console.log("YouTube clicked");
              }}
            >
              <FaYoutube size={20} />
            </a>
            <a 
              href="#" 
              className="text-white hover:text-blue-600 transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                console.log("LinkedIn clicked");
              }}
            >
              <FaLinkedin size={20} />
            </a>
            <a 
              href="#" 
              className="text-white hover:text-pink-400 transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                console.log("Instagram clicked");
              }}
            >
              <FaInstagram size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;