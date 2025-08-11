'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const Hero = () => {
  const [counts, setCounts] = useState({
    businesses: 0,
    products: 0,
    revenue: 0,
    payments: 0
  });

  const [isVisible, setIsVisible] = useState(false);

  const targetCounts = {
    businesses: 1000,
    products: 100000,
    revenue: 100000000,
    payments: 100000000
  };

  useEffect(() => {
    // Trigger animation when component mounts
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const interval = 16; // Update every 16ms for smooth 60fps animation
    const steps = duration / interval;
    
    const timer = setInterval(() => {
      setCounts(prev => {
        const newCounts = { ...prev };
        let allComplete = true;
        
        Object.keys(targetCounts).forEach(key => {
          const target = targetCounts[key as keyof typeof targetCounts];
          const current = prev[key as keyof typeof prev];
          const increment = target / steps;
          
          if (current < target) {
            newCounts[key as keyof typeof newCounts] = Math.min(
              current + increment,
              target
            );
            allComplete = false;
          }
        });
        
        if (allComplete) {
          clearInterval(timer);
        }
        
        return newCounts;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isVisible]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${Math.floor(num / 1000000)}M+`;
    } else if (num >= 1000) {
      return `${Math.floor(num / 1000)}k+`;
    }
    return `${Math.floor(num)}+`;
  };

  return (
    <section 
      className="min-h-screen bg-gradient-to-br from-[#ECF4FD] to-[#FFF6EB] relative overflow-hidden"
      style={{ backgroundColor: '#F5FAFF' }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23061A47' fill-opacity='0.1'%3E%3Cpath d='M30 0l30 30-30 30L0 30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* About Us Tag */}
            <div 
              className="inline-block px-4 py-2 rounded-full text-sm font-medium"
              style={{ backgroundColor: '#E3EEFD', color: '#08225E' }}
            >
              About Us
            </div>

            {/* Main Headline */}
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
              style={{
                fontFamily: 'Inter',
                fontWeight: 700,
                color: '#061A47',
                lineHeight: '120%',
                letterSpacing: '-1px'
              }}
            >
              We're changing the whole game.
            </h1>

            {/* Description */}
            <p 
              className="text-lg md:text-xl max-w-2xl"
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '18px',
                color: '#4C4C4C',
                lineHeight: '145%',
                letterSpacing: '-0.5px'
              }}
            >
              From corner shops to growing enterprises, we provide smart tools 
              that help businesses sell smarter, manage better, and serve their 
              customers with ease.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="w-80 h-96 md:w-96 md:h-[28rem] relative">
              <Image
                src="/blue-suit woman.svg"
                alt="Business woman in blue suit"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="mt-20 lg:mt-32">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
            {/* Section Title */}
            <div className="text-center mb-12">
              <p 
                className="text-base md:text-lg"
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 500,
                  fontSize: '16px',
                  color: '#4C4C4C',
                  lineHeight: '24px',
                  letterSpacing: '0%'
                }}
              >
                Powering the best businesses in Africa
              </p>
            </div>

            {/* Statistics Grid - Single Row */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4">
              {/* Business Owners */}
              <div className="text-center flex-1">
                <div 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2"
                  style={{ color: '#061A47' }}
                >
                  {formatNumber(counts.businesses)}
                </div>
                <div 
                  className="text-sm md:text-base"
                  style={{ color: '#4C4C4C' }}
                >
                  Business owners
                </div>
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px bg-gray-200 h-20"></div>

              {/* Products Added */}
              <div className="text-center flex-1">
                <div 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2"
                  style={{ color: '#061A47' }}
                >
                  {formatNumber(counts.products)}
                </div>
                <div 
                  className="text-sm md:text-base"
                  style={{ color: '#4C4C4C' }}
                >
                  Products Added
                </div>
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px bg-gray-200 h-20"></div>

              {/* Revenue Generated */}
              <div className="text-center flex-1">
                <div 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2"
                  style={{ color: '#061A47' }}
                >
                  {formatNumber(counts.revenue)}
                </div>
                <div 
                  className="text-sm md:text-base"
                  style={{ color: '#4C4C4C' }}
                >
                  Revenue Generated
                </div>
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px bg-gray-200 h-20"></div>

              {/* Payments Made */}
              <div className="text-center flex-1">
                <div 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2"
                  style={{ color: '#061A47' }}
                >
                  {formatNumber(counts.payments)}
                </div>
                <div 
                  className="text-sm md:text-base"
                  style={{ color: '#4C4C4C' }}
                >
                  Payments Made
                </div>
              </div>
            </div>

            {/* Mobile Dividers - Vertical lines between stats */}
            <div className="md:hidden mt-8">
              <div className="flex justify-center space-x-8">
                <div className="w-px bg-gray-200 h-16"></div>
                <div className="w-px bg-gray-200 h-16"></div>
                <div className="w-px bg-gray-200 h-16"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
