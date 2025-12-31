import { assets } from '@/assets/assets'
import NewsLetter from '@/components/NewsLetter'
import Title from '@/components/Title'
import React from 'react'

const Contact = () => {
  return (
    <div className="border-t">

      {/* HEADER SECTION */}
      <div className="text-center text-2xl pt-10">
        <Title text1="CONTACT" text2="US" />
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="my-16 flex flex-col md:flex-row items-center justify-center gap-16 max-w-6xl mx-auto px-6 mb-28">

      
        <div className="overflow-hidden w-full md:max-w-[480px] shadow-sm">
          <img
            src={assets.contact_img}
                    className='w-full h-full object-cover hover:scale-105 transition-transform duration-700' 
         
            alt="Contact Trendz Support"
          />
        </div>

      
        <div className="flex flex-col gap-10 text-sm text-gray-500 md:w-1/2">

          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-gray-800 uppercase tracking-widest">
              Our Store
            </h3>
            <p className="leading-relaxed font-light text-base">
              54821 Trendz Square <br />
              Suite 350, Mumbai <br />
              Maharashtra, India
            </p>
            <p className="leading-relaxed font-light text-base">
              <span className="font-medium text-gray-800">Tel:</span> +91 987-756-5767 <br />
              <span className="font-medium text-gray-800">Email:</span> contact@trendz.com
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-gray-800 uppercase tracking-widest">
              Careers at Trendz
            </h3>
            <p className="leading-relaxed font-light text-base">
              Learn more about our teams and job openings.
            </p>
            
        
            <button className="border border-black px-8 py-4 text-xs tracking-widest uppercase
                               hover:bg-black hover:text-white transition-all duration-500 ease-in-out active:bg-gray-700">
              Explore Openings
            </button>
          </div>
        </div>

      </div>

      {/* NEWSLETTER INTEGRATION */}
      <NewsLetter />
    </div>
  )
}

export default Contact