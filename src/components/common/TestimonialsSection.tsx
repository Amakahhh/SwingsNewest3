'use client';

import { useState } from 'react';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    name: 'Chiddy Onyekachi',
    role: '',
    website: 'https://store.swingsx.com/916862',
    text: `Since switching to Swingsxstore, our customer service has improved significantly. The platform's tools help us stay connected with our customers and respond to their needs more effectively.`,
    profile: '/profile1.svg',
  },
  {
    id: 2,
    name: 'Oguaka Stella Chimee',
    role: 'CEO All Star Trade Promotion Arena Store',
    text: `The flexible payment options on the Swingsxstore platform have been a game-changer for our customers. Transactions are smooth, and we've seen a noticeable increase in customer satisfaction.`,
    profile: '/profile2.svg',
  },
  {
    id: 3,
    name: 'Oshinyemi',
    role: 'CEO Mayoral Enterprise',
    text: `With swingsxstore ecommerce, location is no longer a barrier for my sales. I can reach my clients, anytime, anywhere.`,
    profile: '/profile3.svg',
  },
  {
    id: 4,
    name: 'Adanna Uzo',
    role: 'Founder, Uzo Fashion',
    text: `Swingsxstore simplified inventory management for my fashion brand. I now focus more on sales than manual tracking.`,
    profile: '/profile1.svg',
  },
  {
    id: 5,
    name: 'Michael Ade',
    role: 'Manager, Ade Electronics',
    text: `Tracking sales and stock is now a breeze. Swingsxstore has improved efficiency in my store operations.`,
    profile: '/profile2.svg',
  },
  {
    id: 6,
    name: 'Amaka John',
    role: 'Owner, Amaka Beauty Hub',
    text: `I can manage my store remotely and attend to clients quickly. Swingsxstore is a game changer.`,
    profile: '/profile3.svg',
  },
  {
    id: 7,
    name: 'Victor Obi',
    role: 'CEO Obi Ventures',
    text: `The insights from the app help me make smarter decisions on restocking and promotions.`,
    profile: '/profile1.svg',
  },
  {
    id: 8,
    name: 'Kemi Smith',
    role: 'Owner, Smith Groceries',
    text: `Customer satisfaction has increased because I never run out of stock anymore.`,
    profile: '/profile2.svg',
  },
  {
    id: 9,
    name: 'Tunde Lawal',
    role: 'Founder, Lawal Tech',
    text: `Easy sales tracking and smooth POS operations. Swingsxstore is my favorite business tool.`,
    profile: '/profile3.svg',
  },
];

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCards = 3; // Show 3 cards at a time

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? testimonials.length - visibleCards : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + visibleCards >= testimonials.length ? 0 : prev + 1
    );
  };

  return (
    <div className="bg-[#F5F9FF] py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-12 overflow-hidden">
      {/* Header */}
      <div className="text-center mb-8">
        <p className="text-[#2F84EE] font-inter font-light text-[16px] mb-2 tracking-wide uppercase">
          Testimonials
        </p>
        <h2 className="text-[#08225E] font-inter font-bold text-[32px] sm:text-[40px] leading-[150%] tracking-[-1px] mb-3">
          Real Feedback, Real Results
        </h2>
        <p className="text-[#667085] font-inter font-normal text-[16px] sm:text-[18px] leading-[150%] max-w-xl mx-auto">
          See how we've helped businesses just like yours
        </p>
      </div>

      {/* Arrows */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={handlePrev}
          className="w-10 h-10 flex items-center justify-center border rounded-md border-[#2F84EE] text-[#2F84EE] hover:bg-[#2F84EE] hover:text-white transition"
        >
          ←
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 flex items-center justify-center border rounded-md border-[#2F84EE] text-[#2F84EE] hover:bg-[#2F84EE] hover:text-white transition"
        >
          →
        </button>
      </div>

      {/* Testimonial Cards Row */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${startIndex * (100 / visibleCards)}%)` }}
      >
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md p-6 sm:p-8 flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 aspect-square mx-2"
          >
            {/* Profile */}
            <div className="flex items-center mb-4">
              <Image
                src={item.profile}
                alt={item.name}
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="ml-3">
                <h3 className="text-black font-inter font-medium text-[18px] sm:text-[20px] leading-[150%]">
                  {item.name}
                </h3>
                {item.website && (
                  <a
                    href={item.website}
                    className="text-[#2F84EE] text-[14px] sm:text-[16px] break-all"
                  >
                    {item.website}
                  </a>
                )}
                {item.role && (
                  <p className="text-[#667085] text-[14px] sm:text-[16px]">{item.role}</p>
                )}
              </div>
            </div>

            {/* Quote */}
            <div className="flex">
              <Image
                src="/quote-up.svg"
                alt="Quote"
                width={20}
                height={20}
                className="w-5 h-5 mr-2"
              />
              <p className="text-[#3A3A3A] font-inter font-normal text-[16px] sm:text-[18px] leading-[150%]">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 