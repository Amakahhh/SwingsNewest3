'use client';

import Image from 'next/image';

export default function AboutUsPage() {
  return (
    <div className="bg-white relative overflow-hidden">

      
      {/* Top Right Spiral */}
      <div 
        className="absolute z-0 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] top-0 -right-12 md:-right-16 lg:-right-20 xl:-right-24 opacity-40"
        style={{ 
          transform: 'rotate(-8.53deg)',
          borderRadius: '17.5px',
          border: '1px solid transparent'
        }}
      >
        <Image
          src="/spiralright.svg"
          alt="Spiral decoration"
          width={448}
          height={448}
          className="w-full h-full"
        />
      </div>
      
      {/* Bottom Left Spiral */}
      <div 
        className="absolute z-0 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] bottom-0 left-0 opacity-40"
        style={{ 
          transform: 'rotate(-8.53deg)',
          borderRadius: '17.5px',
          border: '1px solid transparent'
        }}
      >
        <Image
          src="/spiral.svg"
          alt="Spiral decoration"
          width={448}
          height={448}
          className="w-full h-full"
        />
      </div>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 pt-8 md:pt-12 pb-0">
        {/* Top Section - Text and App Store Buttons */}
        <div className="text-center mb-8 md:mb-12">
          {/* Main Headline */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-black mb-6 leading-tight font-inter">
            Your Store Right in Your Pocket
          </h1>
          
          {/* Description */}
          <p className="text-base md:text-lg lg:text-xl text-[#4C4C4C] max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed font-inter">
            Manage your business anytime, anywhere. With the Swingsxstore mobile app, 
            you can track sales, update inventory, and stay connected — all from your phone.
          </p>
          
          {/* App Store Buttons */}
          <div className="flex justify-center gap-4 md:gap-6 flex-wrap">
            {/* Google Play Button */}
            <a 
              href="#" 
              className="relative bg-[#06244A] text-white rounded-lg transition-all duration-200 hover:bg-[#051a3a] shadow-lg"
              style={{ width: '200px', height: '59.26px' }}
            >
              {/* Google Play Logo */}
              <div 
                className="absolute"
                style={{ 
                  width: '34.15px', 
                  height: '38.14px', 
                  top: '10.59px', 
                  left: '14.81px' 
                }}
              >
                <Image
                  src="/playstore.svg"
                  alt="Google Play Store"
                  width={34.15}
                  height={38.14}
                  className="w-full h-full"
                />
              </div>
              
              {/* Google Play Text */}
              <div 
                className="absolute"
                style={{ 
                  width: '155.33px', 
                  height: '55.04px', 
                  top: '2px', 
                  left: '55px' 
                }}
              >
                <Image
                  src="/googletext.svg"
                  alt="Google Play Store Text"
                  width={155.33}
                  height={55.04}
                  className="w-full h-full"
                />
              </div>
            </a>
            
            {/* App Store Button */}
            <a 
              href="#" 
              className="relative bg-[#06244A] text-white rounded-lg transition-all duration-200 hover:bg-[#051a3a] shadow-lg"
              style={{ width: '200px', height: '59.26px' }}
            >
              {/* Apple App Store Logo */}
              <div 
                className="absolute"
                style={{ 
                  width: '34.15px', 
                  height: '38.14px', 
                  top: '10.59px', 
                  left: '14.81px' 
                }}
              >
                <Image
                  src="/apple.svg"
                  alt="Apple App Store"
                  width={34.15}
                  height={38.14}
                  className="w-full h-full"
                />
              </div>
              
              {/* App Store Text */}
              <div 
                className="absolute"
                style={{ 
                  width: '155.33px', 
                  height: '55.04px', 
                  top: '2px', 
                  left: '55px' 
                }}
              >
                <Image
                  src="/appstoretext.svg"
                  alt="App Store Text"
                  width={155.33}
                  height={55.04}
                  className="w-full h-full"
                />
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Section - Three Phones Display */}
        <div className="flex justify-center items-center pb-0">
          <div className="relative">
            {/* Blue lines positioned relative to phone image */}
            <Image
              src="/bluelines.svg"
              alt="Blue decorative lines"
              width={120}
              height={120}
              className="absolute z-0 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 opacity-60"
              style={{
                top: 'clamp(20px, 0vh, 20px)',
                left: 'clamp(-5px, -2vw, -50px)',
                transform: 'rotate(-12deg)'
              }}
            />
            
            {/* Orange lines positioned relative to phone image */}
            <Image
              src="/orangelines.svg"
              alt="Orange decorative lines"
              width={120}
              height={120}
              className="absolute z-0 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 opacity-60"
              style={{
                bottom: 'clamp(5px, 2vh, -20px)',
                right: 'clamp(-40px, -12vw, -120px)',
                transform: 'rotate(9deg)'
              }}
            />
            
            <Image
              src="/threephones.svg"
              alt="Swingsxstore mobile app interface on three phones"
              width={900}
              height={600}
              className="max-w-full h-auto z-10 relative"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
