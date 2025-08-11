'use client';

import Image from 'next/image';

export default function Partners() {
  const partners = [
    {
      name: 'Layers',
      logo: '/layers.svg',
      alt: 'Layers company logo'
    },
    {
      name: 'Sisyphus',
      logo: '/sisyphus.svg',
      alt: 'Sisyphus company logo'
    },
    {
      name: 'Circooles',
      logo: '/circooles.svg',
      alt: 'Circooles company logo'
    },
    {
      name: 'Catalog',
      logo: '/catalog.svg',
      alt: 'Catalog company logo'
    },
    {
      name: 'Quotient',
      logo: '/quotient.svg',
      alt: 'Quotient company logo'
    }
  ];

  // Duplicate logos three times for seamless infinite scroll
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="w-full">
      {/* Partners Container with Exact Specifications - Full Width */}
      <div 
        className="relative overflow-hidden px-4 py-8 md:py-12"
        style={{
          backgroundColor: '#F5F9FF',
          height: '200px'
        }}
      >
        {/* Section Title */}
        <div className="text-center mb-0">
          <h2 
            className="text-base font-medium leading-6 text-center"
            style={{
              fontFamily: 'Inter',
              fontWeight: 500,
              fontSize: '16px',
              lineHeight: '24px',
              letterSpacing: '0%',
              color: '#667085'
            }}
          >
            Over 1K+ Businesses growing with Swingsxstore
          </h2>
        </div>

        {/* Infinite Scrolling Logos Container */}
        <div className="relative overflow-hidden -mt-4">
          <div className="flex animate-scroll">
            {duplicatedPartners.map((partner, index) => (
              <div 
                key={index} 
                className="flex-shrink-0 mx-10 md:mx-14 lg:mx-20 flex items-center justify-center"
              >
                <div className="w-28 h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 flex items-center justify-center">
                  <Image
                    src={partner.logo}
                    alt={partner.alt}
                    width={144}
                    height={144}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
        
        .animate-scroll {
          animation: scroll 12s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
