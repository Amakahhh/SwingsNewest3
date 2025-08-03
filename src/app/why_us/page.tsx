'use client';

import Image from 'next/image';

export default function WhyUsPage() {
  return (
    <div className="bg-[#F5F9FF] min-h-screen relative overflow-hidden">
      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Side - Lady Holding Phone Image */}
          <div className="flex justify-center lg:justify-start w-full">
            <div className="w-full max-w-lg lg:max-w-none">
              <Image
                src="/lady holding phone.jpg"
                alt="Lady holding phone"
                width={616}
                height={612}
                className="w-full aspect-square object-cover rounded-3xl"
                priority
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="w-full space-y-6">
            {/* WHY SWINGSXSTORE Subtitle */}
            <div 
              className="text-center lg:text-left"
              style={{
                fontFamily: 'Inter',
                fontWeight: 300,
                fontStyle: 'normal',
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '20%',
                color: '#026EFF'
              }}
            >
              WHY SWINGSXSTORE
            </div>

            {/* Main Headline */}
            <h1 
              className="text-center lg:text-left text-[#08225E] font-inter mb-8"
              style={{
                fontFamily: 'Inter',
                fontWeight: 700,
                fontStyle: 'normal',
                fontSize: 'clamp(24px, 4vw, 40px)',
                lineHeight: '130%',
                letterSpacing: '-1px'
              }}
            >
              Stay Connected to your sales!
            </h1>

            {/* Features List */}
            <div className="space-y-6 flex flex-col items-center lg:items-start">
              <div className="flex items-start space-x-4 max-w-md lg:max-w-none">
                <Image
                  src="/check.svg"
                  alt="Check mark"
                  width={20}
                  height={20}
                  className="w-5 h-5 mt-1 flex-shrink-0"
                />
                <p 
                  className="text-gray-700 font-inter text-left"
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontStyle: 'normal',
                    fontSize: '16px',
                    lineHeight: '150%',
                    letterSpacing: '0%'
                  }}
                >
                  Receive instant alerts for every sales, whether online or in-store.
                </p>
              </div>

              <div className="flex items-start space-x-4 max-w-md lg:max-w-none">
                <Image
                  src="/check.svg"
                  alt="Check mark"
                  width={20}
                  height={20}
                  className="w-5 h-5 mt-1 flex-shrink-0"
                />
                <p 
                  className="text-gray-700 font-inter text-left"
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontStyle: 'normal',
                    fontSize: '16px',
                    lineHeight: '150%',
                    letterSpacing: '0%'
                  }}
                >
                  Monitor both Ecommerce and in-store sales from a intuitive dashboard.
                </p>
              </div>

              <div className="flex items-start space-x-4 max-w-md lg:max-w-none">
                <Image
                  src="/check.svg"
                  alt="Check mark"
                  width={20}
                  height={20}
                  className="w-5 h-5 mt-1 flex-shrink-0"
                />
                <p 
                  className="text-gray-700 font-inter text-left"
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontStyle: 'normal',
                    fontSize: '16px',
                    lineHeight: '150%',
                    letterSpacing: '0%'
                  }}
                >
                  Store customer information & purchase history to personalize marketing efforts.
                </p>
              </div>

              <div className="flex items-start space-x-4 max-w-md lg:max-w-none">
                <Image
                  src="/check.svg"
                  alt="Check mark"
                  width={20}
                  height={20}
                  className="w-5 h-5 mt-1 flex-shrink-0"
                />
                <p 
                  className="text-gray-700 font-inter text-left"
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontStyle: 'normal',
                    fontSize: '16px',
                    lineHeight: '150%',
                    letterSpacing: '0%'
                  }}
                >
                  Segment products and goods into different batches and keep track of your sales
                </p>
              </div>

              <div className="flex items-start space-x-4 max-w-md lg:max-w-none">
                <Image
                  src="/check.svg"
                  alt="Check mark"
                  width={20}
                  height={20}
                  className="w-5 h-5 mt-1 flex-shrink-0"
                />
                <p 
                  className="text-gray-700 font-inter text-left"
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontStyle: 'normal',
                    fontSize: '16px',
                    lineHeight: '150%',
                    letterSpacing: '0%'
                  }}
                >
                  Transfer stock between stores and request restocks when running low.
                </p>
              </div>

              <div className="flex items-start space-x-4 max-w-md lg:max-w-none">
                <Image
                  src="/check.svg"
                  alt="Check mark"
                  width={20}
                  height={20}
                  className="w-5 h-5 mt-1 flex-shrink-0"
                />
                <p 
                  className="text-gray-700 font-inter text-left"
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontStyle: 'normal',
                    fontSize: '16px',
                    lineHeight: '150%',
                    letterSpacing: '0%'
                  }}
                >
                  Manage product variation and build composite products with ease.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
