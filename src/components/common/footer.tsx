
import React from 'react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-[#031226] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Left section - Logo and tagline */}
          <div className="space-y-4 lg:space-y-6">
            <div className="flex items-center">
              <Image
                src="/Swingxstore Logo.svg"
                alt="SwingsXstore Logo"
                width={200}
                height={40}
                className="h-8 sm:h-10 w-auto"
                priority
              />
            </div>
            
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-sm">
              Selling made easy for businesses
            </p>
            
            {/* Social media icons */}
            <div className="flex items-center space-x-4">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Image
                  src="/facebook.svg"
                  alt="Facebook"
                  width={24}
                  height={24}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Image
                  src="/linkedin.svg"
                  alt="LinkedIn"
                  width={24}
                  height={24}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Image
                  src="/instagram.svg"
                  alt="Instagram"
                  width={24}
                  height={24}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Image
                  src="/x.svg"
                  alt="X (Twitter)"
                  width={24}
                  height={24}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
              </a>
            </div>
          </div>
          
          {/* Middle section - Resources */}
          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-white font-medium text-base sm:text-lg">
              Resources
            </h3>
            
            <nav className="space-y-3">
              <a 
                href="#" 
                className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base"
              >
                Pricing
              </a>
              <a 
                href="#" 
                className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base"
              >
                Tutorial
              </a>
              <a 
                href="#" 
                className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base"
              >
                FAQs
              </a>
            </nav>
          </div>
          
          {/* Right section - Contact Us */}
          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-white font-medium text-base sm:text-lg">
              Contact Us
            </h3>
            
            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-start space-x-3">
                <Image
                  src="/calling.svg"
                  alt="Phone"
                  width={20}
                  height={20}
                  className="w-5 h-5 mt-0.5 flex-shrink-0"
                />
                <span className="text-gray-300 text-sm sm:text-base">
                  08000000000 Calls only
                </span>
              </div>
              
              {/* Email */}
              <div className="flex items-start space-x-3">
                <Image
                  src="/sms.svg"
                  alt="Email"
                  width={20}
                  height={20}
                  className="w-5 h-5 mt-0.5 flex-shrink-0"
                />
                <span className="text-gray-300 text-sm sm:text-base">
                  support@swingsxstore.com
                </span>
              </div>
              
              {/* Location */}
              <div className="flex items-start space-x-3">
                <Image
                  src="/location.svg"
                  alt="Location"
                  width={20}
                  height={20}
                  className="w-5 h-5 mt-0.5 flex-shrink-0"
                />
                <span className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  5, Sanni Adele Close, Ajao Estate,
                   Lagos, Nigeria.
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Divider line */}
        <div className="border-t border-[#222B38] my-8 lg:my-12"></div>
        
        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-gray-400 text-xs sm:text-sm">
            © 2024 Swingsxstore. All rights reserved
          </p>
          
          <div className="flex items-center space-x-6">
            <a 
              href="#" 
              className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm"
            >
              Terms of Use
            </a>
            <a 
              href="#" 
              className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm"
            >
              Privacy policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;