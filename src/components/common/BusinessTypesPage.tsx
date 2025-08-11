'use client';

import Image from 'next/image';

export default function BusinessTypesPage() {
  return (
    <div className="relative overflow-hidden px-4 sm:px-6 lg:px-8">

      {/* Spiral Decorations */}
      <div 
        className="absolute z-0 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] top-0 -right-12 md:-right-16 lg:-right-20 xl:-right-24 opacity-30"
        style={{ transform: 'rotate(-8.53deg)', borderRadius: '17.5px' }}
      >
        <Image
          src="/spiralright.svg"
          alt="Spiral decoration"
          width={448}
          height={448}
          className="w-full h-full"
        />
      </div>

      <div 
        className="absolute z-0 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] bottom-0 left-0 opacity-30"
        style={{ transform: 'rotate(-8.53deg)', borderRadius: '17.5px' }}
      >
        <Image
          src="/spiral.svg"
          alt="Spiral decoration"
          width={448}
          height={448}
          className="w-full h-full"
        />
      </div>

      {/* Main Content */}
      <div className="text-center mb-8 md:mb-12 pt-16 sm:pt-20 lg:pt-28">
        <h1 className="text-[36px] sm:text-[44px] lg:text-[52px] leading-tight text-[#191919] font-bold tracking-tight">
          Tailored for different Industries
        </h1>
        <p className="text-[16px] sm:text-[20px] leading-[1.6] text-[#4C4C4C] max-w-2xl mx-auto mt-4">
          Manage your business anytime, anywhere. With the Swingsxstore mobile app, 
          you can track sales, update inventory, and stay connected — all from your phone.
        </p>
      </div>

      <div className="max-w-7xl mx-auto py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 xl:gap-10 items-center">

          {/* Left Side - Business Types */}
          <div className="w-full space-y-6">
            <div className="bg-[#F5F9FF] rounded-[12px] p-7 space-y-6 w-full max-w-[706px] mx-auto">

              {/* Retail Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <Image
                      src="/cart.svg"
                      alt="Shopping cart"
                      width={48}
                      height={48}
                      className="w-12 h-12"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#08225E] text-[18px] font-bold mb-2">
                      Retail & Stores
                    </h3>
                    <p className="text-[#4C4C4C] text-[14px] leading-[1.5]">
                      Point of Sales Terminal (POS), Inventory Management, Ecommerce, Batch, 
                      Stock Requisition, Stock Transfer, Product Variation, Product Swap
                    </p>
                  </div>
                </div>
              </div>

              {/* Supply Chain Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <Image
                      src="/shop.svg"
                      alt="Shop/Warehouse"
                      width={48}
                      height={48}
                      className="w-12 h-12"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#08225E] text-[18px] font-bold mb-2">
                      Supply Chain
                    </h3>
                    <p className="text-[#4C4C4C] text-[14px] leading-[1.5]">
                      Composite Product, Point of Sales Terminal (POS), Inventory Management, 
                      Ecommerce, Batch, Stock Requisition, Stock Transfer, Product Variation
                    </p>
                  </div>
                </div>
              </div>

              {/* Restaurants Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <Image
                      src="/eat.svg"
                      alt="Food service"
                      width={48}
                      height={48}
                      className="w-12 h-12"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#08225E] text-[18px] font-bold mb-2">
                      Restaurant, Kitchen, Hotels & Bars
                    </h3>
                    <p className="text-[#4C4C4C] text-[14px] leading-[1.5]">
                      Kitchen Display System, Stock Requisition
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - App Image */}
          <div className="flex justify-center lg:justify-end w-full mt-6 lg:mt-0">
            <Image
              src="/onephone.svg"
              alt="Swingsxstore mobile app interface"
              width={300}
              height={600}
              className="max-w-full h-auto"
              priority
            />
          </div>

        </div>
      </div>
    </div>
  );
} 