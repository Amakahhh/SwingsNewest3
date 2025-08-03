'use client';

import Image from 'next/image';

export default function BusinessTypesPage() {
  return (
    <div className=" relative overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Spiral Decorations */}
      <div 
        className="absolute z-0 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] top-0 -right-12 md:-right-16 lg:-right-20 xl:-right-24 opacity-40"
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
        className="absolute z-0 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] bottom-0 left-0 opacity-40"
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
      <div className='text-center mb-8 md:mb-12'><h1 className="text-[40px] leading-[60px] text-[#191919] text-center lg: font-bold tracking-[-1px]">
              Tailored for different Industries
            </h1>
            <p className="text-[20px] leading-[30px] text-[#4C4C4C] text-center lg: font-normal tracking-[-0.5px] max-w-2xl">
              Manage your business anytime, anywhere. With the Swingsxstore mobile app, 
              you can track sales, update inventory, and stay connected — all from your phone.
            </p></div>
      <div className="max-w-7xl mx-auto py-16 lg:py-24">
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            
          
          {/* Left Side */}
          <div className="w-full space-y-6">
            

            <div className="bg-[#F5F9FF] rounded-[12px] p-7 space-y-6 w-full max-w-[706px] mx-auto">
              {/* Retail Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Image
                      src="/cart.svg"
                      alt="Shopping cart"
                      width={24}
                      height={24}
                      className="w-6 h-6"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#08225E] text-[18px] leading-[130%] font-bold mb-2">
                      Retail & Stores
                    </h3>
                    <p className="text-[#4C4C4C] text-[14px] leading-[150%] font-normal">
                      Point of Sales Terminal (POS), Inventory Management, Ecommerce, Batch, Stock Requisition, Stock Transfer, Product Variation, Product Swap.
                    </p>
                  </div>
                </div>
              </div>

              {/* Supply Chain Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Image
                      src="/shop.svg"
                      alt="Shop/Warehouse"
                      width={24}
                      height={24}
                      className="w-6 h-6"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#08225E] text-[18px] leading-[130%] font-bold mb-2">
                      Supply Chain
                    </h3>
                    <p className="text-[#4C4C4C] text-[14px] leading-[150%] font-normal">
                      Composite Product, Point of Sales Terminal (POS), Inventory Management, Ecommerce, Batch, Stock Requisition, Stock Transfer, Product Variation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Restaurants Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Image
                      src="/eat.svg"
                      alt="Food service"
                      width={24}
                      height={24}
                      className="w-6 h-6"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#08225E] text-[18px] leading-[130%] font-bold mb-2">
                      Restaurant, Kitchen, Hotels & Bars
                    </h3>
                    <p className="text-[#4C4C4C] text-[14px] leading-[150%] font-normal">
                      Kitchen Display System, Stock Requisition.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - App Image */}
          <div className="flex justify-center lg:justify-end w-full mt-10 lg:mt-0">
            <div className="relative">
              <Image
                src="/bluelines.svg"
                alt="Blue lines"
                width={120}
                height={120}
                className="absolute z-0 w-8 sm:w-10 md:w-12 lg:w-16 xl:w-20 opacity-60"
                style={{
                  top: 'clamp(20px, 0vh, 20px)',
                  left: 'clamp(-5px, -2vw, -50px)',
                  transform: 'rotate(-12deg)'
                }}
              />
              <Image
                src="/orangelines.svg"
                alt="Orange lines"
                width={120}
                height={120}
                className="absolute z-0 w-8 sm:w-10 md:w-12 lg:w-16 xl:w-20 opacity-60"
                style={{
                  bottom: 'clamp(5px, 2vh, -20px)',
                  right: 'clamp(-40px, -12vw, -120px)',
                  transform: 'rotate(9deg)'
                }}
              />
              <Image
                src="/onephone.svg"
                alt="Swingsxstore mobile app interface"
                width={300}
                height={600}
                className="max-w-full h-auto z-10 relative"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
