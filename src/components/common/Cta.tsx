import React from 'react';
import Image from 'next/image';

const Cta = () => {
  return (
    <div className="w-full bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="relative max-w-[1244px] w-full">
        {/* Main container with background and blur effect */}
        <div className="relative w-full h-[410px] bg-[#06244A] rounded-2xl overflow-hidden">
          {/* Blue blur effect */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#2F80ED] rounded-full blur-[120px] opacity-30"></div>
            <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-[#2F80ED] rounded-full blur-[100px] opacity-20"></div>
          </div>

          {/* White spiral background element */}
          <div className="absolute bottom-0 left-0 z-0">
            <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 bg-white opacity-30 rounded-full"></div>
            <Image
              src="/whitespiral.svg"
              alt="White spiral decoration"
              width={200}
              height={200}
              className="absolute top-0 left-0 w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 opacity-50"
            />
          </div>

          {/* Content container */}
          <div className="relative z-10 h-full">
            {/* Mobile Layout (up to 640px) */}
            <div className="block sm:hidden h-full">
              <div className="px-4 flex flex-col h-full">
                <div className="pt-6 text-center">
                  <h1 className="text-white mb-3">
                    <span className="block font-inter font-bold text-xl leading-[1.5] tracking-[-1px]">
                      Ready to Elevate
                    </span>
                    <span className="block font-inter font-bold text-xl leading-[1.5] tracking-[-1px]">
                      your business?
                    </span>
                  </h1>

                  <p className="text-white font-inter font-normal text-sm leading-[24px] tracking-[-0.5px] mb-4">
                    Sell smarter, earn better now on Swingsxstore
                  </p>

                  <button className="bg-[#2F80ED] hover:bg-[#1E6FDB] text-white font-medium px-4 py-2.5 rounded-lg transition-colors duration-200 flex items-center gap-2 mx-auto text-sm">
                    Get Started
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>

                {/* Phones at bottom */}
                <div className="flex-1 flex items-end justify-center -mb-0.5">
                  <Image
                    src="/twophones.svg"
                    alt="Two mobile phones showing the app interface"
                    width={400}
                    height={300}
                    className="w-44 h-32 object-contain object-bottom"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Medium Layout (640px - 1024px) */}
            <div className="hidden sm:block lg:hidden h-full">
              <div className="px-6 md:px-12 flex flex-col h-full items-center text-center">
                <div className="pt-12 md:pt-16">
                  <h1 className="text-white mb-4 md:mb-6">
                    <span className="block font-inter font-bold text-2xl md:text-3xl leading-[1.5] tracking-[-1px]">
                      Ready to Elevate
                    </span>
                    <span className="block font-inter font-bold text-2xl md:text-3xl leading-[1.5] tracking-[-1px]">
                      your business?
                    </span>
                  </h1>

                  <p className="text-white font-inter font-normal text-base md:text-lg leading-[28px] md:leading-[30px] tracking-[-0.5px] mb-6 md:mb-8">
                    Sell smarter, earn better now on Swingsxstore
                  </p>

                  <button className="bg-[#2F80ED] hover:bg-[#1E6FDB] text-white font-medium px-6 py-3 rounded-lg transition-colors duration-200 flex items-center gap-2 mx-auto">
                    Get Started
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>

                <div className="flex-1 flex items-end justify-center -mb-0.5">
                  <Image
                    src="/twophones.svg"
                    alt="Two mobile phones showing the app interface"
                    width={400}
                    height={300}
                    className="w-56 h-40 md:w-72 md:h-48 object-contain object-bottom"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Desktop Layout (1024px+) */}
            <div className="hidden lg:flex h-full px-12 xl:px-16">
              <div className="flex items-center justify-between w-full">
                <div className="flex-1 text-left max-w-xl">
                  <h1 className="text-white mb-6">
                    <span className="block font-inter font-bold text-4xl xl:text-[48px] leading-[1.5] tracking-[-1px]">
                      Ready to Elevate
                    </span>
                    <span className="block font-inter font-bold text-4xl xl:text-[48px] leading-[1.5] tracking-[-1px]">
                      your business?
                    </span>
                  </h1>

                  <p className="text-white font-inter font-normal text-lg leading-[30px] tracking-[-0.5px] mb-8">
                    Sell smarter, earn better now on Swingsxstore
                  </p>

                  <button className="bg-[#2F80ED] hover:bg-[#1E6FDB] text-white font-medium px-6 py-3 rounded-lg transition-colors duration-200 flex items-center gap-2">
                    Get Started
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>

                <div className="flex-shrink-0 h-full flex items-end -mb-10">
                  <Image
                    src="/twophones.svg"
                    alt="Two mobile phones showing the app interface"
                    width={400}
                    height={300}
                    className="w-80 h-60 xl:w-96 xl:h-72 2xl:w-[400px] 2xl:h-[300px] object-contain object-bottom"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cta; 